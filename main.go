package main

import (
	"log"
	"net/http"

	"github.com/pocketbase/pocketbase"
	"github.com/pocketbase/pocketbase/core"
)

// @title Catalogue Pocketbase API
// @version 1.0
// @description Standalone Pocketbase backend server
// @termsOfService https://khazanacreative.com

// @contact.name API Support
// @contact.url https://github.com/khazanacreative/catalogue-pocketbase
// @contact.email support@khazanacreative.com

// @license.name MIT
// @license.url https://opensource.org/licenses/MIT

func main() {
	app := pocketbase.New()

	// Default health check route
	app.OnServe().BindFunc(func(se *core.ServeEvent) error {
		se.Router.GET("/health", func(e *core.RequestEvent) error {
			return e.JSON(http.StatusOK, map[string]string{"status": "ok"})
		})

		return se.Next()
	})

	log.Println("Starting Pocketbase server...")
	if err := app.Start(); err != nil {
		log.Fatalf("Failed to start Pocketbase: %v", err)
	}
}