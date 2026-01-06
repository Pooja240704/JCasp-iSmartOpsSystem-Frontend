#!/bin/bash

# Jcasp Security Frontend - Deployment Script
# This script helps deploy the application using Docker

set -e

echo "🚀 Jcasp Security Frontend - Docker Deployment"
echo "=============================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        exit 1
    fi

    print_status "Docker and Docker Compose are installed."
}

# Check if .env file exists
check_env() {
    if [ ! -f ".env" ]; then
        print_warning ".env file not found. Creating from .env.example..."
        if [ -f ".env.example" ]; then
            cp .env.example .env
            print_warning "Please edit the .env file with your production values before deploying."
            exit 1
        else
            print_error ".env.example file not found. Please create environment configuration."
            exit 1
        fi
    fi

    print_status "Environment file found."
}

# Backup current deployment
backup_current() {
    if [ "$(docker ps -q -f name=jcasp-security-frontend)" ]; then
        print_status "Backing up current deployment..."
        docker tag jcasp-security-frontend:latest jcasp-security-frontend:backup-$(date +%Y%m%d_%H%M%S) 2>/dev/null || true
    fi
}

# Deploy application
deploy() {
    print_status "Building and deploying application..."

    # Stop existing containers
    docker-compose down

    # Build and start new containers
    docker-compose up --build -d

    # Wait for application to start
    print_status "Waiting for application to start..."
    sleep 10

    # Check if container is running
    if [ "$(docker-compose ps -q frontend)" ]; then
        print_status "✅ Deployment successful!"
        print_status "Application is running at http://localhost:3000"

        # Show logs
        echo ""
        print_status "Recent logs:"
        docker-compose logs --tail=10 frontend
    else
        print_error "❌ Deployment failed. Check logs below:"
        docker-compose logs frontend
        exit 1
    fi
}

# Show status
show_status() {
    echo ""
    print_status "Deployment Status:"
    docker-compose ps

    echo ""
    print_status "Container Health:"
    if [ "$(docker-compose ps -q frontend)" ]; then
        docker-compose exec -T frontend wget --no-verbose --tries=1 --spider http://localhost:3000/api/health && \
        print_status "✅ Health check passed" || print_warning "⚠️  Health check failed"
    fi
}

# Main deployment process
main() {
    check_docker
    check_env
    backup_current
    deploy
    show_status

    echo ""
    print_status "🎉 Deployment complete!"
    echo ""
    echo "Useful commands:"
    echo "  docker-compose logs -f frontend    # View logs"
    echo "  docker-compose restart frontend   # Restart application"
    echo "  docker-compose down              # Stop application"
}

# Handle command line arguments
case "${1:-deploy}" in
    "deploy")
        main
        ;;
    "status")
        show_status
        ;;
    "logs")
        docker-compose logs -f frontend
        ;;
    "restart")
        print_status "Restarting application..."
        docker-compose restart frontend
        show_status
        ;;
    "stop")
        print_status "Stopping application..."
        docker-compose down
        ;;
    "cleanup")
        print_warning "Cleaning up unused Docker resources..."
        docker system prune -f
        docker image prune -f
        ;;
    *)
        echo "Usage: $0 [command]"
        echo ""
        echo "Commands:"
        echo "  deploy   - Deploy the application (default)"
        echo "  status   - Show deployment status"
        echo "  logs     - Show application logs"
        echo "  restart  - Restart the application"
        echo "  stop     - Stop the application"
        echo "  cleanup  - Clean up unused Docker resources"
        ;;
esac
