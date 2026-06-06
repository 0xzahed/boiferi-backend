.PHONY: install dev prod down test lint format prisma-generate prisma-migrate help

help: ## Show this help message
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

install: ## Install all dependencies
	npm install

dev: ## Start development environment with Docker Compose
	docker-compose -f docker-compose.dev.yml up --build

dev-d: ## Start development environment in detached mode
	docker-compose -f docker-compose.dev.yml up --build -d

prod: ## Start production environment with Docker Compose
	docker-compose -f docker-compose.prod.yml up --build -d

down: ## Stop all Docker containers
	docker-compose -f docker-compose.dev.yml down
	down -v

test: ## Run tests for all workspaces
	npm run test --workspaces

test-auth: ## Run auth service tests
	cd services/auth-service && npm test

lint: ## Lint all TypeScript files
	npm run lint

lint-fix: ## Fix linting issues
	npm run lint:fix

format: ## Format all files with Prettier
	npm run format

prisma-generate: ## Generate Prisma clients for all services
	npm run prisma:generate --workspaces

prisma-migrate: ## Run Prisma migrations for all services
	npm run prisma:migrate:dev --workspaces

prisma-seed: ## Seed all databases
	npm run prisma:seed --workspaces

clean: ## Remove all node_modules and build artifacts
	rm -rf node_modules packages/*/node_modules services/*/node_modules
	rm -rf packages/*/dist services/*/dist
	rm -rf packages/*/coverage services/*/coverage
