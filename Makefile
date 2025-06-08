# SMS Perkasa B2B Platform - Makefile
# Common commands for development, testing, and deployment

.PHONY: help install dev build test test-watch test-coverage test-e2e test-visual clean docker-up docker-down deploy-staging deploy-production

# Default target
help:
	@echo "SMS Perkasa B2B Platform - Available Commands"
	@echo "============================================"
	@echo ""
	@echo "Development:"
	@echo "  make install        - Install dependencies"
	@echo "  make dev           - Run development server"
	@echo "  make build         - Build for production"
	@echo "  make clean         - Clean build artifacts"
	@echo ""
	@echo "Testing:"
	@echo "  make test          - Run all tests"
	@echo "  make test-watch    - Run tests in watch mode"
	@echo "  make test-coverage - Run tests with coverage"
	@echo "  make test-e2e      - Run E2E tests"
	@echo "  make test-visual   - Run visual regression tests"
	@echo ""
	@echo "Docker:"
	@echo "  make docker-up     - Start Docker containers"
	@echo "  make docker-down   - Stop Docker containers"
	@echo "  make docker-build  - Build Docker images"
	@echo ""
	@echo "Deployment:"
	@echo "  make deploy-staging    - Deploy to staging"
	@echo "  make deploy-production - Deploy to production"
	@echo ""
	@echo "Storybook:"
	@echo "  make storybook     - Run Storybook locally"
	@echo "  make storybook-build - Build Storybook"

# Install dependencies
install:
	npm install

# Development server
dev:
	npm run dev

# Build for production
build:
	npm run build

# Clean build artifacts
clean:
	rm -rf .next
	rm -rf out
	rm -rf coverage
	rm -rf storybook-static
	rm -rf node_modules/.cache

# Run all tests
test:
	npm test

# Run tests in watch mode
test-watch:
	npm run test:watch

# Run tests with coverage
test-coverage:
	npm run test:coverage

# Run E2E tests
test-e2e:
	npm run test:e2e

# Run visual regression tests
test-visual:
	npm run test:visual

# Update visual regression baselines
test-visual-update:
	npm run test:visual:update

# Run Storybook
storybook:
	npm run storybook

# Build Storybook
storybook-build:
	npm run build-storybook

# Lint code
lint:
	npm run lint

# Type check
typecheck:
	npm run typecheck

# Format code
format:
	npm run format

# Docker commands
docker-up:
	docker-compose up -d

docker-down:
	docker-compose down

docker-build:
	docker-compose build

docker-test:
	docker-compose -f docker-compose.test.yml up --abort-on-container-exit

# Deployment commands
deploy-staging:
	@echo "Deploying to staging..."
	@echo "TODO: Add DigitalOcean deployment script"
	# ./scripts/deploy/digitalocean-deploy.sh staging

deploy-production:
	@echo "Deploying to production..."
	@echo "TODO: Add DigitalOcean deployment script"
	# ./scripts/deploy/digitalocean-deploy.sh production

# Database commands
db-migrate:
	@echo "Running database migrations..."
	@echo "TODO: Add migration script"

db-seed:
	@echo "Seeding database..."
	@echo "TODO: Add seed script"

# Quality checks (run before committing)
quality: lint typecheck test
	@echo "All quality checks passed!"

# Full CI simulation
ci: install quality build
	@echo "CI pipeline simulation complete!"

# Setup development environment
setup:
	cp .env.example .env.local
	npm install
	@echo "Development environment setup complete!"
	@echo "Edit .env.local with your configuration"