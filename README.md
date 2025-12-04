# Project Name

This is a template repository for an enterprise-grade application built with a robust monorepo structure. It emphasizes strict architectural guidelines for both backend and frontend development, promoting maintainability, scalability, and clean code.

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technologies Used](#technologies-used)
- [Architecture](#architecture)
  - [Backend](#backend)
  - [Frontend](#frontend)
- [Getting Started](#getting-started)
- [Commit Convention](#commit-convention)
- [AI Interaction Guidelines](#ai-interaction-guidelines)

## Project Overview

**Name:** `[Project Name - e.g., Enterprise Microservice Platform]`
**Elevator Pitch:** `[One sentence description of what the app does]`

This project aims to provide a scalable and maintainable foundation for building complex enterprise applications. The core principles revolve around Domain-Driven Design (DDD) for the backend and a Feature-Based Architecture for the frontend, ensuring clear separation of concerns and efficient development.

## Key Features

- **Feature A:** `[Description of Feature A]`
- **Feature B:** `[Description of Feature B]`
- **Feature C:** `[Description of Feature C]`

(Refer to `docs/PROJECT_DESCRIPTION.md` to define specific features.)

## Technologies Used

### Backend

- **Framework:** NestJS
- **ORM:** TypeORM (or Prisma)
- **Queue:** BullMQ
- **Testing:** Jest

### Frontend

- **Framework:** Next.js (App Router)
- **Global State Management:** Zustand
- **Server State Management:** TanStack Query (React Query)
- **Styling:** Tailwind CSS, Shadcn UI

## Architecture

### Backend

The backend is built with NestJS, adhering to **Strict Domain-Driven Design (DDD)** and **Clean Architecture** principles. It follows a layered structure: `Domain < Application < Infrastructure < API`.

For detailed architectural guidelines, refer to: [`backend/docs/ARCHITECTURAL_GUIDELINES.md`](./backend/docs/ARCHITECTURAL_GUIDELINES.md)

### Frontend

The frontend leverages Next.js (App Router) and follows a **Feature-Driven Architecture**. This approach organizes code by feature, promoting modularity and maintainability.

For detailed architectural guidelines, refer to: [`frontend/docs/ARCHITECTURAL_GUIDELINES.md`](./frontend/docs/ARCHITECTURAL_GUIDELINES.md)

## Getting Started

To get a local copy up and running, follow these simple steps:

1.  **Clone the repository:**
    ```bash
    git clone [repository-url]
    cd [repository-name]
    ```
2.  **Install dependencies:**
    ```bash
    # For the backend
    cd backend
    npm install # or yarn install
    cd ..

    # For the frontend
    cd frontend
    npm install # or yarn install
    cd ..
    ```
3.  **Set up environment variables:**
    Create `.env` files in the `backend/` and `frontend/` directories based on provided `.env.example` (if any).

4.  **Run the application:**
    ```bash
    # For the backend
    cd backend
    npm run start:dev # or yarn start:dev
    cd ..

    # For the frontend
    cd frontend
    npm run dev # or yarn dev
    cd ..
    ```

(More specific instructions will be provided as the project is generated.)

## Commit Convention

All commits in this repository must adhere to the Conventional Commits specification. This ensures a clear and consistent commit history, which is crucial for automated tools and human readability.

For detailed commit guidelines, refer to: [`docs/COMMIT_CONVENTION.md`](./docs/COMMIT_CONVENTION.md)

## AI Interaction Guidelines

This project is designed to be developed with the assistance of AI agents (like Gemini, Copilot). Specific guidelines are in place to ensure effective and structured interactions.

Refer to: [`docs/PROMPT_GUIDEBOOK.md`](./docs/PROMPT_GUIDEBOOK.md) for how to interact with the AI.
The AI's operational context is defined in [`GEMINI.md`](./GEMINI.md).
