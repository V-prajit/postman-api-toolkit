# API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication
Most endpoints are public for testing purposes. Future updates will include JWT authentication for protected routes.

---

## Health Check Endpoints

### GET /health
Returns basic health status of the API.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2025-10-26T12:00:00.000Z",
  "uptime": 3600.5,
  "service": "postman-api-toolkit"
}
```

### GET /health/ready
Kubernetes-compatible readiness probe.

### GET /health/live
Kubernetes-compatible liveness probe.

---

## Echo Endpoints

### POST /echo
Echoes back request data - useful for debugging.

**Request:**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -H "X-Custom-Header: test" \
  -d '{"key": "value"}'
```

**Response:**
```json
{
  "receivedAt": "2025-10-26T12:00:00.000Z",
  "method": "POST",
  "path": "/echo",
  "query": {},
  "headers": {
    "content-type": "application/json",
    "x-custom-header": "test"
  },
  "body": {
    "key": "value"
  },
  "ip": "::1"
}
```

---

## Users API

### GET /users
List all users.

**Response:**
```json
{
  "count": 3,
  "users": [
    {
      "id": 1,
      "name": "Alice Chen",
      "email": "alice@example.com"
    }
  ]
}
```

### GET /users/:id
Get a specific user by ID.

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Alice Chen",
  "email": "alice@example.com"
}
```

**Response (404 Not Found):**
```json
{
  "error": "User not found",
  "id": 999
}
```

### POST /users
Create a new user.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com"
}
```

**Response (201 Created):**
```json
{
  "message": "User created successfully",
  "user": {
    "id": 4,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "message": "Name and email are required"
}
```

### PUT /users/:id
Update an existing user.

**Request:**
```json
{
  "name": "John Updated"
}
```

**Response:**
```json
{
  "message": "User updated successfully",
  "user": {
    "id": 4,
    "name": "John Updated",
    "email": "john@example.com"
  }
}
```

### DELETE /users/:id
Delete a user.

**Response:**
```json
{
  "message": "User deleted successfully",
  "user": {
    "id": 4,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## Error Responses

### 404 Not Found
```json
{
  "error": "Not Found",
  "message": "Cannot GET /invalid-path",
  "availableEndpoints": ["/health", "/echo", "/users"]
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error",
  "message": "Something went wrong"
}
```

---

## Rate Limiting
- **Limit:** 100 requests per 15 minutes per IP
- **Response when exceeded:**
```json
{
  "error": "Too many requests",
  "message": "Rate limit exceeded. Try again later.",
  "retryAfter": 900
}
```

---

## Response Times
All requests include response time logging in the server console:
```
[2025-10-26T12:00:00.000Z] POST /echo - 200 (34ms)
```

Color coding:
- 🟢 Green: 2xx success
- 🟡 Yellow: 4xx client errors
- 🔴 Red: 5xx server errors
