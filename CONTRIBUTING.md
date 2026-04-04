# Contributing to Despacho Control

First off, thank you for considering contributing to Despacho Control!

## Development Setup

The project is a monorepo containing both the server (NestJS) and client (Angular).

### Prerequisites

- Node.js >= 22.14.0
- Docker and Docker Compose

### Getting Started

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development environment (Database + Application):
   ```bash
   npm start
   ```

## Development Workflow

### Server (Backend)

Located in the `server/` directory.

- Build: `npm run build -w server`
- Test: `npm test -w server`
- Lint: `npm run lint -w server`

### Client (Frontend)

Located in the `client/` directory.

- Build: `npm run build -w client`
- Test: `npm test -w client`
- Lint: `npm run lint -w client`

## Pull Request Process

1. Ensure all tests pass.
2. Follow the existing coding style (Prettier and ESLint).
3. Update documentation if you add new features.
4. Your PR will be reviewed by the maintainers.

## Standards

This project follows the **Nexus Framework** standards for AI-Assisted Development.
