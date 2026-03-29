package server

import (
	"net/http"

	"github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites/internal/database"
	"github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites/internal/handler"
	"github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites/internal/logging"
	"github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites/internal/middleware"
)

// NewRouter builds the HTTP router with all routes and middleware.
func NewRouter(db *database.DB) http.Handler {
	mux := http.NewServeMux()

	// --- Health ---
	mux.HandleFunc("GET /api/v1/health", handler.HealthHandler)

	// --- Auth (public) ---
	authHandler := handler.NewAuthHandler(db)
	mux.HandleFunc("POST /api/v1/auth/register", authHandler.Register)
	mux.HandleFunc("POST /api/v1/auth/login", authHandler.Login)

	// --- Google Auth + OTP (public) ---
	googleHandler := handler.NewGoogleHandler(db)
	mux.HandleFunc("POST /api/v1/auth/google", googleHandler.GoogleAuth)
	mux.HandleFunc("POST /api/v1/auth/send-otp", googleHandler.SendOTP)
	mux.HandleFunc("POST /api/v1/auth/verify-otp", googleHandler.VerifyOTP)
	mux.HandleFunc("POST /api/v1/auth/forgot-password", googleHandler.ForgotPassword)
	mux.HandleFunc("POST /api/v1/auth/reset-password", googleHandler.ResetPassword)

	// --- Protected routes (require auth) ---
	authMw := middleware.Auth(db)

	// Auth - me
	mux.Handle("GET /api/v1/auth/me", authMw(http.HandlerFunc(authHandler.Me)))

	// Projects
	projectHandler := handler.NewProjectHandler(db)
	mux.Handle("POST /api/v1/projects", authMw(http.HandlerFunc(projectHandler.GetProject)))
	mux.Handle("POST /api/v1/projects/create", authMw(http.HandlerFunc(projectHandler.CreateProject)))
	mux.Handle("DELETE /api/v1/projects", authMw(http.HandlerFunc(projectHandler.DeleteProject)))

	// Account management (protected)
	mux.Handle("GET /api/v1/account", authMw(http.HandlerFunc(googleHandler.GetAccountInfo)))
	mux.Handle("POST /api/v1/account/link-google", authMw(http.HandlerFunc(googleHandler.LinkGoogle)))
	mux.Handle("POST /api/v1/account/setup-password", authMw(http.HandlerFunc(googleHandler.SetupPassword)))
	mux.Handle("POST /api/v1/account/change-email", authMw(http.HandlerFunc(googleHandler.ChangeEmail)))
	mux.Handle("POST /api/v1/account/confirm-email", authMw(http.HandlerFunc(googleHandler.ConfirmChangeEmail)))
	mux.Handle("DELETE /api/v1/account", authMw(http.HandlerFunc(googleHandler.DeleteAccount)))

	// Bot Builder / Console (protected)
	botBuilder := handler.NewBotBuilderHandler(db)

	// Embed widget (public)
	mux.HandleFunc("GET /api/v1/embed/script.js", botBuilder.GetEmbedScript)
	mux.HandleFunc("GET /api/v1/embed/config/{project_id}", botBuilder.GetPublicEmbedConfig)

	mux.Handle("POST /api/v1/console/status/{project_id}", authMw(http.HandlerFunc(botBuilder.GetSetupStatus)))
	mux.Handle("POST /api/v1/console/discover-subdomains/{project_id}", authMw(http.HandlerFunc(botBuilder.DiscoverSubdomains)))
	mux.Handle("POST /api/v1/console/crawl/{project_id}", authMw(http.HandlerFunc(botBuilder.CrawlWebsite)))
	mux.Handle("POST /api/v1/console/crawl-status/{job_id}", authMw(http.HandlerFunc(botBuilder.GetCrawlJobStatus)))
	mux.Handle("POST /api/v1/console/chunk/{project_id}", authMw(http.HandlerFunc(botBuilder.ChunkDocuments)))
	mux.Handle("POST /api/v1/console/upload/{project_id}", authMw(http.HandlerFunc(botBuilder.UploadFile)))
	mux.Handle("POST /api/v1/console/api-key/{project_id}", authMw(http.HandlerFunc(botBuilder.SaveAPIKey)))
	mux.Handle("POST /api/v1/console/embed/{project_id}", authMw(http.HandlerFunc(botBuilder.EmbedChunks)))
	mux.Handle("POST /api/v1/console/re-embed/{project_id}", authMw(http.HandlerFunc(botBuilder.ReEmbedChunks)))
	mux.Handle("POST /api/v1/console/embed-plan/{project_id}", authMw(http.HandlerFunc(botBuilder.GetEmbedPlan)))
	mux.Handle("POST /api/v1/console/embed-pause/{job_id}", authMw(http.HandlerFunc(botBuilder.PauseEmbedJob)))
	mux.Handle("POST /api/v1/console/embed-status/{job_id}", authMw(http.HandlerFunc(botBuilder.GetEmbedJobStatus)))
	mux.Handle("POST /api/v1/console/documents/{project_id}", authMw(http.HandlerFunc(botBuilder.GetDocuments)))
	mux.Handle("POST /api/v1/console/chunks/{project_id}", authMw(http.HandlerFunc(botBuilder.GetChunks)))
	mux.Handle("POST /api/v1/console/test-chat/{project_id}", authMw(http.HandlerFunc(botBuilder.TestChat)))
	mux.Handle("PUT /api/v1/console/settings/{project_id}", authMw(http.HandlerFunc(botBuilder.UpdateProjectSettings)))
	mux.Handle("PUT /api/v1/console/settings/behavior/{project_id}", authMw(http.HandlerFunc(botBuilder.UpdateBehaviorSettings)))
	mux.Handle("POST /api/v1/console/customization/{project_id}", authMw(http.HandlerFunc(botBuilder.GetBotCustomization)))
	mux.Handle("PUT /api/v1/console/customization/{project_id}", authMw(http.HandlerFunc(botBuilder.SaveBotCustomization)))
	mux.Handle("POST /api/v1/console/realtime-analytics/{project_id}", authMw(http.HandlerFunc(botBuilder.GetProjectAnalytics)))
	mux.Handle("GET /api/v1/console/deploy/{project_id}", authMw(http.HandlerFunc(botBuilder.GetDeploymentStatus)))
	mux.Handle("POST /api/v1/console/deploy/{project_id}", authMw(http.HandlerFunc(botBuilder.DeployProjectBot)))
	mux.Handle("PUT /api/v1/console/model/{project_id}", authMw(http.HandlerFunc(botBuilder.SaveModelSelection)))
	mux.Handle("DELETE /api/v1/console/data/{project_id}", authMw(http.HandlerFunc(botBuilder.DeleteProjectData)))

	// Chat endpoint (public — no auth, called from embedded widgets)
	chatHandler := handler.NewChatHandler(db)
	mux.HandleFunc("POST /api/v1/chat/{bot_token}", chatHandler.Chat)

	// Apply middleware stack
	var h http.Handler = mux
	h = middleware.DBActivity(db)(h)
	h = logging.RequestLogger(h)
	h = middleware.CORS(h)

	return h
}
