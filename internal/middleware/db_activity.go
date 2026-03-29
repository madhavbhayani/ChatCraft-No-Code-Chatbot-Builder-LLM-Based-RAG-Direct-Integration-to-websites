package middleware

import (
	"net/http"

	"github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites/internal/database"
)

// DBActivity ensures DB availability for DB-backed endpoints and tracks activity
// so idle pool disconnect logic can safely decide when to close connections.
func DBActivity(db *database.DB) func(http.Handler) http.Handler {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			// Health endpoint should never wake the database.
			if r.URL.Path == "/api/v1/health" {
				next.ServeHTTP(w, r)
				return
			}

			if err := db.EnsureConnected(r.Context()); err != nil {
				http.Error(w, `{"error":"Database temporarily unavailable"}`, http.StatusServiceUnavailable)
				return
			}

			db.BeginUse()
			defer db.EndUse()

			next.ServeHTTP(w, r)
		})
	}
}
