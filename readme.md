# Laundry Service Backend API – Documentation

## Overview

This backend API powers the Laundry Service web application, handling user authentication and order management.

The API is REST-based and returns JSON responses.
Base URL examples:

```
http://localhost:3000/api (when running on local machine)
https://toBeDecided.com/api (will change before hosting)
```

---

## Authentication

- Sign-up and login return a **JWT token**.
- For protected endpoints, include the token in the `Authorization` header:

```
Authorization: Bearer <your_token_here>
```

---

## Endpoints

### 1. User Authentication

#### ** POST http://localhost:3000/admin/admin/signup**

Create a new admin user.

```json
{
  "name": "John Doe",
  "email": "admin@example.com",
  "password": "securepassword"
}
```

Response:

```json
{ "message": "User created successfully" }
```

Log in an admin user and get a JWT token.

#### **POST http://localhost:3000/admin/admin/login **

```json
{
  "email": "admin@example.com",
  "password": "securepassword"
}
```

Response:

```json
{
  "token": "jwt_token_here",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "admin@example.com"
  }
}
```

---

### 2. Orders

Submit a new laundry order.

#### **POST http://localhost:3000/orders/submit **

```json
{
  "name": "Jane Doe",
  "phoneNumber": "1234567890",
  "location": "Campus Hall",
  "locationDetail": "Near library",
  "roomNumber": 12,
  "basketSize": "Large",
  "price": 1500,
  "transID": "TX123456"
}
```

Response:

```json
{ "message": "Order submitted successfully" }
```

Get all orders

#### **GET http://localhost:3000/orders/view/all **

.
Get an order by ID.

#### **GET http://localhost:3000/orders/view/:id (where :id = 1, 2, 3,...... )**

List all pending orders.

#### **GET http://localhost:3000/orders/view/status/pending**

List all accepted orders

#### **GET http://localhost:3000/orders/view/status/accepted**

.
List all completed orders.

#### **GET http://localhost:3000/orders/view/status/completed**

Accept an order (status changes from `pending` → `accepted`)

#### **GET http://localhost:3000/orders/acceptOrder/:id (where :id = 1, 2, 3, .......)**

.
Complete an order (status changes from `accepted` → `completed`).

#### **GET http://localhost:3000/orders/completeOrder/:id (where :id = 1, 2, 3, ......)**

Delete all completed orders.

#### **DELETE http://localhost:3000/orders/delete/completed **

Delete a specific order by ID.

#### **DELETE http://localhost:3000/orders/delete/:id (where :id = 1, 2, 3)**

## Notes for Frontend Developer

- Always send JSON in the request body (`Content-Type: application/json`).
- After login, store the JWT token securely and send it in the `Authorization` header for protected routes.
- Orders are automatically given a `pending` status when created.
- Status transitions are:

```
pending → accepted → completed
```
