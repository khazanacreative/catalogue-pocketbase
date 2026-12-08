FROM golang:1.22-alpine AS builder

WORKDIR /app

# Copy go mod and download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy source code
COPY *.go ./

# Build the binary
RUN CGO_ENABLED=0 go build -o pocketbase ./main.go

# Final stage
FROM alpine:3.18

WORKDIR /root/

# Copy binary from builder
COPY --from=builder /app/pocketbase .

# Expose Pocketbase port
EXPOSE 8090

# Start Pocketbase
CMD ["./pocketbase", "serve"]