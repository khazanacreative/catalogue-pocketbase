package main

import (
	"log"
	"net/http"

	"github.com/pocketbase/pocketbase"
)

// @title Catalogue Pocketbase API
// @version 1.0
// @description Pocketbase backend for catalogue-sheet application
// @termsOfService https://khazanacreative.com

// @contact.name API Support
// @contact.url https://github.com/khazanacreative/catalogue-pocketbase
// @contact.email support@khazanacreative.com

// @license.name MIT
// @license.url https://opensource.org/licenses/MIT

func main() {
	app := pocketbase.New()

	// Default health check route
	app.OnServe().Add(func(se *pocketbase.ServeEvent) error {
		http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
			w.Write([]byte(`{"status": "ok"}`))
		})

		return nil
	})

	log.Println("Starting Pocketbase server...")
	if err := app.Start(); err != nil {
		log.Fatalf("Failed to start Pocketbase: %v", err)
	}
}