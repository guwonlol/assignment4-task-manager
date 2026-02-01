# Assignment 4 – Task Manager API (MVC + RBAC)

This project is an extension of Assignment 3 and demonstrates a secure, scalable backend architecture using the MVC pattern, JWT authentication, password hashing, and Role-Based Access Control (RBAC).

## Project Architecture (MVC)

The application follows the **Model–View–Controller (MVC)** architecture:

- **Models** – Define database schemas using Mongoose
- **Controllers** – Contain business logic and database operations
- **Routes** – Define API endpoints and connect them to controllers
- **Middleware** – Handle authentication and role-based authorization

---

## Data Models (Two Objects)

### 1. Task (Primary Object)

Represents a task in the system.

**Fields:**
- `title` (String, required)
- `description` (String, required)
- `status` (pending / in_progress / completed)
- `priority` (Number, 1–5)
- `category` (ObjectId → Category)

Tasks support full CRUD operations.

---

### 2. Category (Secondary Object)

Represents a predefined task category.

**Categories:**
- work
- study
- personal

Categories are automatically seeded and referenced by tasks using MongoDB ObjectId relationships.

---

## Authentication & Security

### Password Hashing
- User passwords are hashed using **bcrypt**
- Plain-text passwords are never stored in the database

### JWT Authentication
- Users log in via `/auth/login`
- On successful login, a **JWT token** is generated
- The token contains the user ID and role
- Tokens are verified using middleware on protected routes

---

## Role-Based Access Control (RBAC)

The system implements RBAC using middleware:

| Action | Access |
|------|-------|
| GET (Read) | Public |
| POST (Create) | Admin only |
| PUT (Update) | Admin only |
| DELETE (Delete) | Admin only |

RBAC is enforced using a role-checking middleware that ensures only users with the `admin` role can modify data.

---

## API Endpoints (Main)

### Authentication
- `POST /auth/register` – Register a new user
- `POST /auth/login` – Login and receive JWT

### Tasks
- `GET /tasks` – Get all tasks (public)
- `POST /tasks` – Create task (admin only)
- `PUT /tasks/:id` – Update task (admin only)
- `DELETE /tasks/:id` – Delete task (admin only)

### Categories
- `GET /categories` – Get predefined categories

