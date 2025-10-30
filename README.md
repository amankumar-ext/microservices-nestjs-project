# Microservices Learning Project

This project was created to understand how microservices architecture works in practice. It demonstrates a complete microservices ecosystem using NestJS, managed with Turborepo for efficient development and deployment.

## 🎯 Project Purpose

This is a learning project designed to explore and understand:

- Microservices architecture patterns
- Service-to-service communication
- API Gateway implementation
- Monorepo management with Turborepo
- NestJS framework for building scalable Node.js applications

## 🏗️ Architecture Overview

The project implements a typical e-commerce microservices architecture with the following components:

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   API Gateway   │────│   User Service   │    │ Product Service │
│    (Port 3001)  │    │   (Port 4001)    │    │   (Port 4002)   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
         │
         └─────────────────────────────────────────────────────────
                                │
                    ┌──────────────────┐
                    │  Order Service   │
                    │   (Port 4003)    │
                    └──────────────────┘
```

## 📦 Services

### 🚪 API Gateway (`apps/api-gateway`)

- **Port**: 3001
- **Purpose**: Central entry point for all client requests
- **Features**:
  - Routes requests to appropriate microservices
  - Handles cross-cutting concerns (authentication, logging, rate limiting)
  - Service discovery and load balancing

### 👤 User Service (`apps/user-service`)

- **Port**: 4001
- **Purpose**: Manages user accounts and authentication
- **Features**:
  - User registration and login
  - Profile management
  - User authentication and authorization

### 📦 Product Service (`apps/product-service`)

- **Port**: 4002
- **Purpose**: Manages product catalog and inventory
- **Features**:
  - Product CRUD operations
  - Inventory management
  - Product search and filtering

### 🛒 Order Service (`apps/order-service`)

- **Port**: 4003
- **Purpose**: Handles order processing and management
- **Features**:
  - Order creation and processing
  - Order history and tracking
  - Integration with user and product services

## 🛠️ Technology Stack

- **Framework**: [NestJS](https://nestjs.com/) - A progressive Node.js framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - For type safety and better development experience
- **Monorepo**: [Turborepo](https://turborepo.com/) - For efficient build system and task running
- **Package Manager**: npm with workspaces
- **Testing**: Jest for unit and integration testing
- **Linting**: ESLint with Prettier for code formatting

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 10.9.2

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd microserviceproject1
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install dependencies for all services**
   ```bash
   # This will install dependencies for all apps and packages
   npm run build
   ```

### Running the Services

#### Development Mode

**Run all services simultaneously:**

```bash
npm run start:dev
```

**Run individual services:**

```bash
# API Gateway
cd apps/api-gateway && npm run start:dev

# User Service
cd apps/user-service && npm run start:dev

# Product Service
cd apps/product-service && npm run start:dev

# Order Service
cd apps/order-service && npm run start:dev
```

#### Production Mode

```bash
# Build all services
npm run build

# Start all services
npm run start:prod
```

## 📝 Available Scripts

### Root Level Scripts

- `npm run dev` - Start all services in development mode
- `npm run build` - Build all services
- `npm run lint` - Lint all services
- `npm run format` - Format code using Prettier
- `npm run start:dev` - Start all services in development mode

### Service Level Scripts (available in each service directory)

- `npm run start` - Start the service
- `npm run start:dev` - Start in development mode with hot reload
- `npm run start:debug` - Start in debug mode
- `npm run build` - Build the service
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Lint the service code

## 🔧 Development Tools

This project includes several development tools for maintaining code quality:

- **TypeScript**: Static type checking across all services
- **ESLint**: Code linting with consistent rules
- **Prettier**: Code formatting for consistent style
- **Jest**: Testing framework for unit and integration tests
- **Turborepo**: Efficient task running and caching

## 📚 Learning Outcomes

Through this project, you can learn:

1. **Microservices Patterns**:
   - Service decomposition
   - Database per service
   - API Gateway pattern
   - Service discovery

2. **NestJS Framework**:
   - Dependency injection
   - Decorators and modules
   - Controllers and services
   - Middleware and guards

3. **Monorepo Management**:
   - Shared dependencies
   - Cross-service development
   - Build optimization with Turborepo

4. **Development Best Practices**:
   - TypeScript for type safety
   - Testing strategies
   - Code organization
   - Configuration management

## 🔗 Service Communication

Services communicate through HTTP REST APIs. The API Gateway acts as the central hub, routing requests to appropriate services based on the endpoint patterns.

## 🧪 Testing

Each service includes comprehensive testing setup:

```bash
# Run tests for all services
npm run test

# Run tests for specific service
cd apps/user-service && npm run test

# Run e2e tests
npm run test:e2e
```

## 📖 Further Learning

To extend this project, consider implementing:

- Database integration (PostgreSQL, MongoDB)
- Message queues (RabbitMQ, Apache Kafka)
- Service mesh (Istio)
- Containerization (Docker, Kubernetes)
- Monitoring and logging (Prometheus, ELK stack)
- Circuit breakers and resilience patterns

## 🤝 Contributing

This is a learning project. Feel free to experiment, add new features, or improve existing ones to deepen your understanding of microservices architecture.

## 📄 License

This project is for educational purposes.
