# 🚀 Microservices Architecture with NestJS

A complete microservices architecture built with **NestJS**, **TypeScript**, and **Turbo** monorepo structure. This project demonstrates modern microservices patterns including API Gateway, service-to-service communication, and proper module organization.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   API Gateway   │    │   User Service  │    │  Order Service  │
│    Port: 3001   │────│    Port: 4003   │    │    Port: 4001   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                                              │
         │              ┌─────────────────┐             │
         └──────────────│ Product Service │─────────────┘
                        │    Port: 4002   │
                        └─────────────────┘
```

## 📦 Services

### 🌐 API Gateway (`apps/api-gateway`)
- **Port**: 3001
- **Purpose**: Central entry point for all client requests
- **Features**:
  - Request routing to appropriate microservices
  - HTTP service integration for inter-service communication
  - Comprehensive error handling
  - Type-safe parameter validation

### 👥 User Service (`apps/user-service`)
- **Port**: 4003
- **Purpose**: User management and authentication
- **Endpoints**:
  - `GET /users` - Get all users
  - `GET /users/:id` - Get user by ID
  - `POST /users` - Create new user

### 📦 Order Service (`apps/order-service`)
- **Port**: 4001
- **Purpose**: Order processing and management
- **Status**: Basic structure implemented

### 🛍️ Product Service (`apps/product-service`)
- **Port**: 4002
- **Purpose**: Product catalog and inventory management
- **Status**: Basic structure implemented

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Monorepo**: [Turbo](https://turbo.build/)
- **HTTP Client**: [@nestjs/axios](https://docs.nestjs.com/techniques/http-module)
- **Validation**: [class-validator](https://github.com/typestack/class-validator)
- **Testing**: [Jest](https://jestjs.io/)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amankumar-ext/microservices-nestjs-project.git
   cd microservices-nestjs-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start all services**
   ```bash
   # Start User Service (Port 4003)
   npm run dev --workspace=apps/user-service

   # Start API Gateway (Port 3001)
   npm run dev --workspace=apps/api-gateway

   # Start Order Service (Port 4001)
   npm run dev --workspace=apps/order-service

   # Start Product Service (Port 4002)
   npm run dev --workspace=apps/product-service
   ```

### Alternative: Start Individual Services

```bash
# User Service
cd apps/user-service
npm run start:dev

# API Gateway
cd apps/api-gateway
npm run start:dev

# Order Service
cd apps/order-service
npm run start:dev

# Product Service
cd apps/product-service
npm run start:dev
```

## 🧪 Testing the Services

### Direct Service Access
```bash
# User Service (Direct)
curl http://localhost:4003/users
curl http://localhost:4003/users/1

# Order Service (Direct)
curl http://localhost:4001/orders

# Product Service (Direct)
curl http://localhost:4002/products
```

### Through API Gateway
```bash
# Users through API Gateway
curl http://localhost:3001/users
curl http://localhost:3001/users/1
```

## 📁 Project Structure

```
microservices-nestjs-project/
├── apps/
│   ├── api-gateway/          # API Gateway service
│   │   ├── src/
│   │   │   ├── modules/
│   │   │   │   └── user-service/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   └── package.json
│   ├── user-service/         # User management service
│   │   ├── src/
│   │   │   ├── users/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   └── package.json
│   ├── order-service/        # Order processing service
│   └── product-service/      # Product catalog service
├── packages/
│   ├── eslint-config/        # Shared ESLint configuration
│   ├── typescript-config/    # Shared TypeScript configuration
│   └── ui/                   # Shared UI components
├── package.json              # Root package.json
└── turbo.json               # Turbo configuration
```

## 🔧 Development

### Adding New Services

1. Create a new NestJS application:
   ```bash
   cd apps/
   nest new your-service-name
   ```

2. Update the service port in `main.ts`
3. Add service integration to API Gateway
4. Update `turbo.json` and root `package.json`

### Inter-Service Communication

Services communicate via HTTP using the `@nestjs/axios` module:

```typescript
// In API Gateway
@Injectable()
export class UserService {
  constructor(private readonly httpService: HttpService) {}

  getUsers(): Observable<any> {
    return this.httpService.get('http://localhost:4003/users').pipe(
      map(response => response.data),
      catchError(error => {
        // Handle errors
        return throwError(() => new HttpException(
          'Service unavailable',
          HttpStatus.SERVICE_UNAVAILABLE
        ));
      })
    );
  }
}
```

## 🧪 Testing

```bash
# Run tests for all services
npm run test

# Run tests for specific service
npm run test --workspace=apps/user-service

# Run e2e tests
npm run test:e2e --workspace=apps/api-gateway
```

## 🚀 Deployment

### Docker (Coming Soon)
- Individual Dockerfiles for each service
- Docker Compose for local development
- Kubernetes manifests for production

### Environment Variables
Create `.env` files for each service:

```env
# API Gateway
PORT=3001
USER_SERVICE_URL=http://localhost:4003
ORDER_SERVICE_URL=http://localhost:4001
PRODUCT_SERVICE_URL=http://localhost:4002

# User Service
PORT=4003
DATABASE_URL=your_database_url

# Order Service
PORT=4001
DATABASE_URL=your_database_url

# Product Service
PORT=4002
DATABASE_URL=your_database_url
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [NestJS](https://nestjs.com/) - Progressive Node.js framework
- [Turbo](https://turbo.build/) - High-performance build system
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript

## 📞 Support

If you have any questions or need help with setup, please open an issue on GitHub.

---

**Happy Coding! 🎉**