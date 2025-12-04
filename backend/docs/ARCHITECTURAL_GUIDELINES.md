# Enterprise-Grade `NestJS` Architecture Guidelines

> **Strict Rules for AI Code Generation**
> **Context:** Large-Scale, Event-Driven, DDD-based NestJS Application.

---

## 1. Core Architectural Principles

We follow **Strict Domain-Driven Design (DDD)** and **Clean Architecture**. The dependency rule is absolute:
**Domain < Application < Infrastructure < API**

1.  **Domain Layer:** Pure TypeScript. NO framework dependencies (no NestJS decorators, no TypeORM, no Redis). Contains Entities, Value Objects, and Domain Events.
2.  **Application Layer:** Orchestration. Use Cases (Command/Query Handlers). Interfaces for Repositories.
3.  **Infrastructure Layer:** Implementation. TypeORM Entities, Redis caching, 3rd party adapters.
4.  **API Layer:** Controllers, Resolvers, DTOs.

---

## 2. Directory Structure (Strict Layout)

Generate code following this tree exactly. Unit tests (`.spec.ts`) must be colocated with their source files.

```text
src/
├── modules/                          # Bounded Contexts
│   └── [domain-context]/             # e.g., "sales", "inventory"
│       ├── api/                      # PRESENTATION LAYER
│       │   ├── dtos/                 # Request/Response DTOs (Validation)
│       │   ├── controllers/          # HTTP Endpoints
│       │   └── consumers/            # Message Queue Consumers (RabbitMQ/BullMQ)
│       │
│       ├── application/              # APPLICATION LAYER
│       │   ├── use-cases/            # Services/Command Handlers
│       │   │   ├── create-order/
│       │   │   │   ├── create-order.command.ts
│       │   │   │   ├── create-order.use-case.ts
│       │   │   │   └── create-order.use-case.spec.ts
│       │   ├── ports/                # Interfaces (Ports)
│       │   │   └── order.repository.port.ts
│       │   └── subscribers/          # Domain Event Listeners
│       │
│       ├── domain/                   # DOMAIN LAYER (Pure TS)
│       │   ├── entities/
│       │   ├── value-objects/
│       │   ├── events/               # Domain Events
│       │   └── errors/               # Domain Specific Errors
│       │
│       └── infrastructure/           # INFRASTRUCTURE LAYER
│           ├── persistence/          # Database
│           │   ├── orm-entities/     # TypeORM/Prisma Schemas
│           │   ├── mappers/          # Domain <-> ORM Mappers
│           │   └── repositories/     # Implementation of Ports
│           └── adapters/             # External Services (Stripe, SendGrid)
│
├── shared/                           # Shared Kernel (DDD)
│   ├── domain/                       # AggregateRoot, ValueObject base classes
│   ├── infra/                        # Base Repository, Logger
│   └── utils/
│
├── config/                           # Environment Configuration
│
└── main.ts                           # API Entry Point