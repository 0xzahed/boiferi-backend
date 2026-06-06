# Boiferi - Online Bookstore Platform Backend

A production-ready microservices backend for an online bookstore platform built with Node.js, Express, TypeScript, Prisma, PostgreSQL, Redis, and Docker.

## Architecture

- **Monorepo**: npm workspaces with shared package `@boiferi/shared`
- **Microservices**: 10 independent services communicating via REST APIs
- **API Gateway**: Express-based proxy routing to all services
- **Authentication**: JWT access/refresh tokens with RBAC (SUPER_ADMIN, ADMIN, CUSTOMER)
- **Database**: PostgreSQL with separate databases per service
- **Caching/Sessions**: Redis
- **Containerization**: Docker & Docker Compose

## Services

| Service | Port | Description |
|---------|------|-------------|
| API Gateway | 8080 | Reverse proxy & routing |
| Auth Service | 4001 | Authentication & authorization |
| User Service | 4002 | Profiles, addresses, wishlists |
| Book Service | 4003 | Books, authors, publishers, inventory |
| Category Service | 4004 | Hierarchical categories |
| Cart Service | 4005 | Shopping cart management |
| Order Service | 4006 | Orders & status history |
| Payment Service | 4007 | Payments & transactions |
| Review Service | 4008 | Book reviews & ratings |
| Notification Service | 4009 | Emails & in-app notifications |

## Quick Start

```bash
# Copy environment template
cp .env.example .env

# Install dependencies
npm install

# Start infrastructure & services
docker-compose -f docker-compose.dev.yml up --build
```

## Development

```bash
# Run a specific service
cd services/auth-service && npm run dev

# Generate Prisma client
cd services/<service> && npx prisma generate

# Run database migrations
cd services/<service> && npx prisma migrate dev
```

## API Documentation

Each service exposes Swagger UI at `/docs` when running locally.

## Project Structure

```
boiferi-backend/
├── packages/shared/          # Shared utilities, middlewares, types
├── services/
│   ├── api-gateway/          # API Gateway
│   ├── auth-service/         # Authentication
│   ├── user-service/         # User management
│   ├── book-service/         # Book catalog
│   ├── category-service/     # Categories
│   ├── cart-service/         # Shopping cart
│   ├── order-service/        # Orders
│   ├── payment-service/      # Payments
│   ├── review-service/       # Reviews
│   └── notification-service/ # Notifications
├── docker/                   # Docker configurations
├── nginx/                    # Nginx configuration
├── docker-compose.dev.yml    # Development orchestration
└── package.json              # Root workspace config
```

## Testing

```bash
# Run all tests
npm test

# Run tests for a specific service
cd services/auth-service && npm test
```

## License

MIT
