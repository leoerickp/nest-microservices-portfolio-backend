# Portfolio Microservices Backend

This is a robust and scalable backend system for a Portfolio application, built entirely with **NestJS** and structured using a **Microservices Architecture**. This design allows each core domain of the portfolio to operate independently, ensuring better fault isolation, easier maintainability, and horizontal scalability.

## 🏗️ Architecture Overview

The system is designed around an **API Gateway** pattern. The API Gateway acts as the single entry point for all client requests, routing them to the appropriate underlying microservice via TCP or other transport layers supported by NestJS. 

By splitting the domains into smaller, decoupled services, this architecture:
- **Separates Concerns:** Each service is solely responsible for its own domain logic (e.g., handling users, experiences, or specific skills).
- **Enables Independent Deployment:** Services can be updated and deployed without affecting the rest of the application.
- **Improves Scalability:** High-traffic services can be scaled independently of low-traffic ones.
- **Maintains Data Isolation:** Each microservice can manage its own database or collections independently, preventing direct data coupling.

## 🧩 Microservices Topology

The ecosystem consists of the following isolated Node.js applications:

1. **API Gateway (`api-gateway/`)**: The main orchestrator. It receives HTTP REST requests from the frontend and forwards them internally to the respective microservices.
2. **Users Microservice (`microservice-users/`)**: Handles core user identity, authentication, and user data.
3. **Roles Microservice (`microservice-roles/`)**: Manages authorization, user roles, and access control policies.
4. **Experiences Microservice (`microservice-experiences/`)**: Manages the portfolio owner's work history, educational experiences, and professional milestones.
5. **Hard Skills Microservice (`microservice-hard-skills/`)**: Dedicated to managing technical skills, proficiencies, and endorsements.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- [Docker](https://www.docker.com/) and Docker Compose
- Any package manager (`npm`, `yarn`, or `pnpm` depending on your setup)

### 1. Database Setup (MongoDB)

This project uses **MongoDB** as its main database, containerized for an easy onboarding experience. The container automatically maps the data to a local `/mongo` directory for persistence.

Start the database by running:

```bash
docker-compose up -d
```

### 2. Running the Microservices

*Note: Since this is a microservices environment, you must install dependencies and start each service (or primarily the Gateway and the services you are working on).*

1. Navigate to the desired microservice folder (e.g., `cd api-gateway`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the service in development mode:
   ```bash
   npm run start:dev
   ```
*(Repeat the process for the API Gateway and the underlying microservices you intend to run in your local environment).*

## 🛠️ Built With

- **[NestJS](https://nestjs.com/)**: A progressive Node.js framework for building efficient, reliable, and scalable server-side applications.
- **[MongoDB](https://www.mongodb.com/)**: A source-available cross-platform document-oriented database program.
- **[Docker Compose](https://docs.docker.com/compose/)**: For managing and orchestrating the database infrastructure seamlessly.
