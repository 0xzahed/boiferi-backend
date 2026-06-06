# Boiferi Coding Standards

## General Principles

- **Clean Architecture**: Controllers -> Services -> Repositories
- **DRY**: Reuse utilities from `@boiferi/shared`
- **SOLID**: Single responsibility per class/module
- **Type Safety**: Strict TypeScript with no implicit any

## Naming Conventions

- **Files**: kebab-case (`auth.service.ts`)
- **Classes**: PascalCase (`AuthService`)
- **Interfaces**: PascalCase with I prefix optional
- **Enums**: PascalCase, members UPPER_SNAKE_CASE
- **Constants**: UPPER_SNAKE_CASE
- **Functions/Variables**: camelCase

## Code Organization

### Controller Pattern
```typescript
class XController {
  private readonly service = new XService();
  action = async (req, res, next) => { try { ... } catch (e) { next(e); } };
}
```

### Service Pattern
```typescript
class XService {
  private readonly repository = new XRepository();
  async doSomething(data: any) { ... }
}
```

### Repository Pattern
```typescript
class XRepository {
  async findById(id: string) { return prisma.model.findUnique({ where: { id } }); }
}
```

## Error Handling

- Use custom exceptions from `@boiferi/shared`
- Always pass errors to `next(error)` in controllers
- Never swallow errors silently

## Validation

- Use Joi schemas in `validators/` directory
- Apply `validateRequest` middleware on routes
- Validate at the edge (controller/route level)

## Database

- Use Prisma for all database operations
- Never write raw SQL unless absolutely necessary
- Use transactions for multi-step operations
- Soft delete with `isActive: false` instead of hard deletes where appropriate

## Testing

- Unit tests for services and repositories
- Integration tests for controllers
- Mock external dependencies
- Clean test data between runs

## Logging

- Use the shared Winston logger
- Log at appropriate levels: error, warn, info, debug
- Include contextual metadata (userId, requestId)
