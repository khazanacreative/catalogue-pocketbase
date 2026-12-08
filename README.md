# catalogue-pocketbase

Standalone Pocketbase backend server written in Go.

## Overview

This repository contains a standalone Pocketbase server setup that can be used as a CMS backend for any application. Pocketbase is an open-source backend that includes:

- embedded database (_SQLite_) with **realtime subscriptions**
- built-in **files and users management**
- convenient **Admin dashboard UI**
- and simple **REST-ish API**

## Quick Start

### Option 1: Run Locally

```bash
# 1. Install dependencies
go mod tidy

# 2. Build and run
go run main.go serve
```

Pocketbase will be available at: http://127.0.0.1:8090

### Option 2: Using Docker

```bash
# Build the Docker image
docker build -t catalogue-pocketbase .

# Run the container
docker run -d -p 8090:8090 catalogue-pocketbase
```

Pocketbase will be available at: http://localhost:8090

### Option 3: Deploy to Vercel

The repository's root `vercel.json` builds and serves the Vite frontend.
Set `VITE_POCKETBASE_URL` in the Vercel project environment to the URL of a
separately hosted PocketBase backend. PocketBase uses a local SQLite database,
so host the backend on a service with persistent storage rather than relying
on Vercel's ephemeral filesystem.

## Administration

After starting Pocketbase, access the admin dashboard:

- URL: http://127.0.0.1:8090/_
- Login with the admin account you created during first setup

### Creating the `posts` Collection

1. Go to the admin dashboard
2. Navigate to **Collections** > **+ Add Collection**
3. Create a new collection named **`posts`**
4. Add the following fields:

| Field Name | Type | Settings |
|------------|------|----------|
| `date` | Date | - |
| `slug` | Text | **Set as Unique** |
| `title` | Text | - |
| `content` | Editor | - |
| `excerpt` | Text | - |
| `image` | File | - |
| `author` | Text | - |

5. Click **Save** to create the collection

### Adding Sample Data

1. Go to **Collections** > **posts** > **+ New Record**
2. Fill in the fields:
   - `date`: Select a date
   - `slug`: A unique identifier (e.g., "selamat-datang")
   - `title`: Post title
   - `content`: Post content (using the editor)
   - `excerpt`: Short summary
   - `image`: Upload an image file
   - `author`: Author name
3. Click **Save**

## Environment Variables

Create a `.env` file or set these variables:

```env
# Pocketbase server URL (for frontend connection)
VITE_POCKETBASE_URL="http://127.0.0.1:8090"

# Collection name storing blog posts
VITE_POCKETBASE_COLLECTION="posts"
```

## Development

### Building the binary

```bash
# Build for production
CGO_ENABLED=0 go build -o pocketbase ./main.go

# Or using Docker
docker build -t catalogue-pocketbase .
```

### Running tests

```bash
go test ./...
```

## Repository Structure

```
catalogue-pocketbase/
├── go.mod              # Go module definition
├── main.go             # Main application entry point
├── Dockerfile          # Docker configuration for deployment
├── README.md           # This file
└── .gitignore          # Git ignore rules
```

## License

MIT License - see the LICENSE file for details.