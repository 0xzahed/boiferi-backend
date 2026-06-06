# Boiferi Architecture

## Overview

Boiferi is a microservices-based backend for an online bookstore platform. It follows clean architecture principles with separation of concerns, dependency inversion, and modular design.

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Nginx Gateway (8080)                 │
│              Routes /api/v1/<service>/*                 │
└─────────────────────────────────────────────────────────┘
                          │
        ┌─────────────────┼─────────────────┐
        │                 │                 │
   ┌────▼────┐       ┌────▼────┐      ┌────▼────┐
   │  Auth   │       │  User   │      │  Book   │
   │  4001   │       │  4002   │      │  4003   │
   └────┬────┘       └────┬────┘      └────┬────┘
        │                 │                 │
   ┌────▼────┐       ┌────▼────┐      ┌────▼────┐
   │Category │       │  Cart   │      │  Order  │
   │  4004   │       │  4005   │      │  4006   │
   └────┬────┘       └────┬────┘      └────┬────┘
        │                 │                 │
   ┌────▼────┐       ┌────▼────┐
   │ Payment │       │  Review │
   │  4007   │       │  4008   │
   └────┬────┘       └────┬────┘
        │
   ┌────▼────┐
   │Notification
   │  4009   │
   └─────────┘
```

## Technology Stack

- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js 4
- **Language**: TypeScript 5
- **ORM**: Prisma
- **Databases**: PostgreSQL 15 (per-service)
- **Cache**: Redis 7
- **Containerization**: Docker & Docker Compose
- **Reverse Proxy**: Nginx

## Service Communication

Services communicate via HTTP REST APIs through the shared `@boiferi/shared` package utilities:
- `httpClient` for inter-service requests
- JWT validation for authentication
- Redis for caching and session management

## Data Architecture

Each service owns its own PostgreSQL database:
- `auth_db`, `user_db`, `book_db`, `category_db`, `cart_db`, `order_db`, `payment_db`, `review_db`, `notification_db`

## Security

- **Authentication**: JWT access tokens (15 min) + refresh tokens (7 days)
- **Authorization**: RBAC with roles (SUPER_ADMIN, ADMIN, CUSTOMER)
- **Transport**: Helmet headers, CORS, rate limiting
- **Passwords**: bcrypt hashing with salt rounds 12

## Directory Structure per Service

```
services/<service>/
├── src/
│   ├── configs/        # Environment configuration
│   ├── controllers/    # HTTP request handlers
│   ├── dto/            # Data transfer objects
│   ├── repositories/   # Database access layer
│   ├── routes/         # Express route definitions
│   ├── services/       # Business logic
│   ├── validators/     # Input validation schemas
│   ├── utils/          # Prisma client initialization
│   ├── app.ts          # Express application setup
│   └── server.ts       # Bootstrap & graceful shutdown
├── prisma/
│   └── schema.prisma   # Database schema
├── Dockerfile.dev      # Development container
├── Dockerfile.prod     # Production container
├── package.json        # Service dependencies
└── tsconfig.json       # TypeScript configuration
```
