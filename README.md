

# Collaborative Code View API

A RESTful backend API for a collaborative code and project management
application. The API provides user registration and login, user
management, project creation, project-member assignment, and
code-submission management.

## Table of Contents

-   [Overview](#overview)
-   [Technology Stack](#technology-stack)
-   [Project Structure](#project-structure)
-   [Getting Started](#getting-started)
-   [Environment Variables](#environment-variables)
-   [Running the API](#running-the-api)
-   [API Endpoints](#api-endpoints)
-   [Request Examples](#request-examples)
-   [Database Notes](#database-notes)
-   [Current Implementation Notes](#current-implementation-notes)

## Overview

The Collaborative Code View API is built with Node.js, Express and
TypeScript. It connects to a PostgreSQL database and separates
application logic into routes, controllers, services, types and database
configuration.

The current codebase includes functionality for:

-   Registering users and logging in.
-   Retrieving, updating and deleting users.
-   Creating and viewing projects.
-   Assigning a user to a project.
-   Creating, viewing by project, and deleting code submissions.

## Technology Stack

  Technology       Purpose
  ---------------- ---------------------------------------------
  Node.js          JavaScript runtime
  TypeScript       Typed application development
  Express 5        HTTP server and routing
  PostgreSQL       Relational database
  `pg`             PostgreSQL client
  `bcryptjs`       Password hashing and comparison
  `jsonwebtoken`   JWT creation during login
  `dotenv`         Environment variable configuration
  `tsx`            Development runtime
  `nodemon`        Automatic server restart during development
  `ts-node`        Running the TypeScript server script

## Project Structure

``` text
Collaborative-code-view/
├── src/
│   ├── config/
│   │   └── database.ts
│   ├── controllers/
│   │   ├── authoControllers.ts
│   │   ├── projectController.ts
│   │   └── submissionControllers.ts
│   ├── middleware/
│   │   └── authMiddleware.ts
│   ├── routes/
│   │   ├── authoRoutes.ts
│   │   ├── projectRoutes.ts
│   │   └── submissionRoutes.ts
│   ├── service/
│   │   ├── projectService.ts
│   │   ├── submissionService.ts
│   │   └── userService.ts
│   ├── types/
│   │   ├── express.d.ts
│   │   ├── project.types.ts
│   │   ├── submission.types.ts
│   │   └── user.types.ts
│   └── server.ts
├── .env                 # Local environment file; do not commit
├── .gitignore
├── package.json
└── tsconfig.json
```

### Folder responsibilities

-   **config:** Database connection and query helper.
-   **controllers:** Handle HTTP requests, responses and errors.
-   **routes:** Define API URL paths and connect them to controllers.
-   **service:** Contain database operations and application logic.
-   **middleware:** Reserved for request-processing middleware; the
    current auth middleware file is empty.
-   **types:** Define TypeScript interfaces and type aliases.
-   **server.ts:** Configures and starts the Express application.

## Getting Started

### Prerequisites

Install the following before running the project:

-   Node.js and npm.
-   PostgreSQL.
-   A PostgreSQL database with the tables and columns expected by the
    service queries.

### 1. Clone the repository

``` bash
git clone https://github.com/nokuphiwa02/Job-tracker-Api.git
cd Job-tracker-Api
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. Add your own local PostgreSQL
credentials and a private JWT secret:

``` env
DB_USER=your_database_user
DB_HOST=localhost
DB_DATABASE=your_database_name
DB_PASSWORD=your_database_password
DB_PORT=5432
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
```

Do not upload or commit your real `.env` file. The repository's
`.gitignore` is configured to ignore it.

### 4. Prepare the database

Create a PostgreSQL database and the tables/columns required by the SQL
queries in the service files. The uploaded project does not include a
database migration or schema SQL file, so the exact table definitions
are not documented here.

## Running the API

Start the development server:

``` bash
npm run dev
```

The server uses port `5000` by default, or the value configured in
`PORT`.

Build TypeScript:

``` bash
npm run build
```

Run the server using the package's start script:

``` bash
npm start
```

The available scripts are:

  Command           Description
  ----------------- --------------------------------------------------
  `npm run dev`     Starts `src/server.ts` using `tsx` and `nodemon`
  `npm run build`   Compiles TypeScript using `tsc`
  `npm start`       Runs `src/server.ts` using `ts-node`

## API Endpoints

Base URL for local development:

``` text
http://localhost:5000
```

### Authentication and users

All routes in this section are mounted under `/api/auth`.

  Method   Endpoint                Description
  -------- ----------------------- -----------------------
  POST     `/api/auth/register`    Register a user
  POST     `/api/auth/login`       Log in a user
  GET      `/api/auth/users`       Retrieve all users
  GET      `/api/auth/users/:id`   Retrieve a user by ID
  PUT      `/api/auth/users/:id`   Update a user
  DELETE   `/api/auth/users/:id`   Delete a user

Registration request fields used by the controller:

``` json
{
  "name": "Example User",
  "email": "user@example.com",
  "password": "your_password",
  "role": "Submitter"
}
```

The user role type currently defines `Review` and `Submitter`.

Login request:

``` json
{
  "email": "user@example.com",
  "password": "your_password"
}
```

On successful login, the controller returns a JWT token with a one-hour
expiry.

### Projects

  Method   Endpoint                      Description
  -------- ----------------------------- ----------------------------
  POST     `/api/projects`               Create a project
  GET      `/api/projects`               Retrieve all projects
  POST     `/api/projects/:id/members`   Assign a user to a project

Create-project request fields used by the service:

``` json
{
  "userId": 1,
  "name": "Collaborative Code Review",
  "project_status": "pending"
}
```

Assign a member request:

``` json
{
  "userId": 2
}
```

The project status type currently includes `pending`, `rejected`,
`Approved` and `in_review`.

### Code submissions

  --------------------------------------------------------------------------------
  Method                  Endpoint                         Description
  ----------------------- -------------------------------- -----------------------
  POST                    `/api/submissions`               Create a code
                                                           submission

  GET                     `/api/submission/:id/projects`   Retrieve submissions
                                                           for a project ID

  DELETE                  `/api/submissions/:id`           Delete a submission by
                                                           ID
  --------------------------------------------------------------------------------

Create-submission request:

``` json
{
  "projectId": 1,
  "code_status": "pending"
}
```

The submission status type currently includes `pending`, `approved` and
`rejected`.

## Request Examples

Use Postman, Insomnia or another API client to send requests.

Example login request:

``` http
POST http://localhost:5000/api/auth/login
Content-Type: application/json
```

``` json
{
  "email": "user@example.com",
  "password": "your_password"
}
```

Example: retrieve all projects:

``` http
GET http://localhost:5000/api/projects
```

Example: retrieve submissions associated with project ID `1`:

``` http
GET http://localhost:5000/api/submission/1/projects
```

## Database Notes

The database helper reads the PostgreSQL connection settings from `.env`
and exports a reusable `query` function. The service layer uses the
following table names:

-   `users`
-   `projects`
-   `code_submissions`

The code expects fields including user email, password hash, name and
role; project user ID, name, status and assigned members; and submission
project ID and code status. Confirm the exact schema against your own
PostgreSQL database before running the API.

## Current Implementation Notes

This README describes the uploaded source code as it currently exists. A
few items should be reviewed before treating the API as
production-ready:

1.  **Registration parameter order:** The `register` controller and
    `createUser` service currently pass the `name` and `role` arguments
    in inconsistent positions. Align the function signature, call and
    SQL parameter order.
2.  **User update parameter order:** The values passed to the
    `UPDATE users` query do not currently match the order of the SQL
    placeholders. Review this before using the update endpoint.
3.  **Authentication middleware:** `src/middleware/authMiddleware.ts` is
    empty, and the current routes do not apply authentication
    middleware. Although login creates a JWT, the API does not currently
    verify that token to protect routes.
4.  **Project type definition:** Review the `NewProject` type, including
    the `project_status` omission spelling, so it accurately reflects
    the fields required when creating a project.
5.  **Database schema:** No schema or migration file was included in the
    uploaded project. Add a version-controlled SQL schema or migration
    scripts to make setup reproducible.
6.  **Validation and access control:** Add request validation,
    role-based authorization and appropriate ownership checks before
    deploying the API.

## Contributing

1.  Fork the repository.
2.  Create a feature branch.
3.  Make and test your changes.
4.  Commit with a clear message.
5.  Open a pull request describing the changes.

## Repository

[GitHub --
Job-tracker-Api](https://github.com/nokuphiwa02/Job-tracker-Api)
