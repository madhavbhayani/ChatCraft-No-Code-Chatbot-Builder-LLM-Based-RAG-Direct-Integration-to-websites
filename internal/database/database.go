package database

import (
	"context"
	"fmt"
	"log"
	"sync"
	"sync/atomic"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
	"golang.org/x/sync/singleflight"
)

// DB wraps the pgx connection pool.
type DB struct {
	Pool *pgxpool.Pool

	databaseURL string

	mu             sync.RWMutex
	reconnectGroup singleflight.Group
	activeUsers    atomic.Int64
	lastActivityNS atomic.Int64

	stopIdleWatcher chan struct{}
	stopOnce        sync.Once
}

const (
	connectTimeout = 10 * time.Second
)

func applyPoolSettings(config *pgxpool.Config) {
	// Connection pool settings — optimized for concurrent jobs.
	config.MaxConns = 20
	// Allow Neon compute to autosuspend when there is no workload.
	// Keeping MinConns at 0 avoids permanently pinned idle connections.
	config.MinConns = 0
	config.MaxConnLifetime = 30 * time.Minute
	// Idle connections should be released so compute can suspend.
	config.MaxConnIdleTime = 10 * time.Minute
}

func (db *DB) touch() {
	db.lastActivityNS.Store(time.Now().UnixNano())
}

func (db *DB) BeginUse() {
	db.activeUsers.Add(1)
	db.touch()
}

func (db *DB) EndUse() {
	n := db.activeUsers.Add(-1)
	if n < 0 {
		db.activeUsers.Store(0)
	}
	db.touch()
}

func (db *DB) ActiveUsers() int64 {
	return db.activeUsers.Load()
}

// Connect establishes a connection pool to PostgreSQL (NeonDB).
func Connect(databaseURL string) (*DB, error) {
	config, err := pgxpool.ParseConfig(databaseURL)
	if err != nil {
		return nil, fmt.Errorf("failed to parse database URL: %w", err)
	}
	applyPoolSettings(config)

	ctx, cancel := context.WithTimeout(context.Background(), connectTimeout)
	defer cancel()

	pool, err := pgxpool.NewWithConfig(ctx, config)
	if err != nil {
		return nil, fmt.Errorf("failed to create connection pool: %w", err)
	}

	// Verify connection
	if err := pool.Ping(ctx); err != nil {
		pool.Close()
		return nil, fmt.Errorf("failed to ping database: %w", err)
	}

	db := &DB{
		Pool:            pool,
		databaseURL:     databaseURL,
		stopIdleWatcher: make(chan struct{}),
	}
	db.touch()

	return db, nil
}

// EnsureConnected lazily reconnects when the pool has been closed due to inactivity.
func (db *DB) EnsureConnected(ctx context.Context) error {
	db.mu.RLock()
	existing := db.Pool
	db.mu.RUnlock()
	if existing != nil {
		db.touch()
		return nil
	}

	_, err, _ := db.reconnectGroup.Do("db-reconnect", func() (interface{}, error) {
		db.mu.RLock()
		pool := db.Pool
		db.mu.RUnlock()
		if pool != nil {
			db.touch()
			return nil, nil
		}

		config, err := pgxpool.ParseConfig(db.databaseURL)
		if err != nil {
			return nil, fmt.Errorf("failed to parse database URL during reconnect: %w", err)
		}
		applyPoolSettings(config)

		connectCtx := ctx
		cancel := func() {}
		if _, hasDeadline := ctx.Deadline(); !hasDeadline {
			connectCtx, cancel = context.WithTimeout(ctx, connectTimeout)
		}
		defer cancel()

		newPool, err := pgxpool.NewWithConfig(connectCtx, config)
		if err != nil {
			return nil, fmt.Errorf("failed to recreate db pool: %w", err)
		}

		if err := newPool.Ping(connectCtx); err != nil {
			newPool.Close()
			return nil, fmt.Errorf("failed to ping db after reconnect: %w", err)
		}

		db.mu.Lock()
		if db.Pool == nil {
			db.Pool = newPool
			db.touch()
			db.mu.Unlock()
			log.Printf("[db] pool reconnected on demand")
			return nil, nil
		}
		db.mu.Unlock()

		// Another goroutine already reconnected while we were creating this pool.
		newPool.Close()
		db.touch()
		return nil, nil
	})

	return err
}

// StartIdleDisconnectWatcher closes the pool when no DB activity is observed
// for idleTimeout and there are no active DB users.
func (db *DB) StartIdleDisconnectWatcher(idleTimeout, checkEvery time.Duration) {
	if idleTimeout <= 0 {
		return
	}
	if checkEvery <= 0 {
		checkEvery = 30 * time.Second
	}

	go func() {
		ticker := time.NewTicker(checkEvery)
		defer ticker.Stop()

		for {
			select {
			case <-ticker.C:
				if db.ActiveUsers() > 0 {
					continue
				}

				lastNS := db.lastActivityNS.Load()
				if lastNS == 0 {
					continue
				}
				if time.Since(time.Unix(0, lastNS)) < idleTimeout {
					continue
				}

				db.mu.Lock()
				if db.ActiveUsers() == 0 && db.Pool != nil {
					db.Pool.Close()
					db.Pool = nil
					log.Printf("[db] pool closed after %s of inactivity", idleTimeout)
				}
				db.mu.Unlock()
			case <-db.stopIdleWatcher:
				return
			}
		}
	}()
}

// Close shuts down the connection pool.
func (db *DB) Close() {
	db.stopOnce.Do(func() {
		close(db.stopIdleWatcher)
	})

	db.mu.Lock()
	pool := db.Pool
	db.Pool = nil
	db.mu.Unlock()

	if pool != nil {
		pool.Close()
	}
}

// HealthCheck verifies the database connection is alive.
func (db *DB) HealthCheck(ctx context.Context) error {
	if err := db.EnsureConnected(ctx); err != nil {
		return err
	}

	db.mu.RLock()
	pool := db.Pool
	db.mu.RUnlock()
	if pool == nil {
		return fmt.Errorf("database pool unavailable")
	}
	db.touch()

	return pool.Ping(ctx)
}
