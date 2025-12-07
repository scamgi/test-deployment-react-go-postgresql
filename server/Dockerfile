# Stage 1: Build
# Changed from 1.21-alpine to alpine (latest) to match your local Go 1.25+
FROM golang:alpine AS builder
WORKDIR /app
COPY go.mod ./
# Copy source code
COPY . .
# Download dependencies and tidy up
RUN go mod tidy
# Build the binary
RUN CGO_ENABLED=0 GOOS=linux go build -o main .

# Stage 2: Run
FROM alpine:latest
WORKDIR /root/
COPY --from=builder /app/main .
EXPOSE 8080
CMD ["./main"]
