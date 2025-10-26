# 🚀 Postman API Toolkit

A simple REST API testing toolkit built with Express.js - perfect for developers who need a lightweight API to test Postman collections, debug HTTP requests, and validate API workflows.

## 📋 Features

- **Health Check Endpoints** - Monitor API health, readiness, and liveness
- **Echo Service** - Reflects request data back (headers, body, query params)
- **User CRUD API** - Simple in-memory user management for testing
- **Request Logging** - Color-coded logs with response times
- **CORS Support** - Cross-origin requests enabled
- **Rate Limiting** - Prevent API abuse (100 req/15min per IP)
- **JWT Authentication** - Secure endpoints with Bearer tokens
- **Input Validation** - Express-validator for request validation

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/V-prajit/postman-api-toolkit.git
cd postman-api-toolkit

# Install dependencies
npm install

# Start the server
npm start
```

Server runs on `http://localhost:3000`

## 📚 API Endpoints

### Health Checks
```
GET /health        - Basic health check
GET /health/ready  - Readiness probe (K8s compatible)
GET /health/live   - Liveness probe (K8s compatible)
```

### Echo Service
```
GET  /echo  - Returns usage instructions
POST /echo  - Echoes back request body, headers, and metadata
PUT  /echo  - Echoes back PUT request data
DELETE /echo - Echoes back DELETE request confirmation
```

### Users API
```
GET    /users      - List all users
GET    /users/:id  - Get user by ID
POST   /users      - Create new user (requires: name, email)
PUT    /users/:id  - Update user
DELETE /users/:id  - Delete user
```

## 💡 Example Usage

### Test with curl
```bash
# Health check
curl http://localhost:3000/health

# Echo test
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello, API!"}'

# Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'

# Get all users
curl http://localhost:3000/users
```

### Test with Postman
1. Import the provided Postman collection (`postman/collection.json`)
2. Send requests to test each endpoint
3. View request/response logs in color-coded terminal output

## 🔧 Configuration

Edit `server.js` or set environment variables:

- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (`development`/`production`)

## 📖 Use Cases

- **Testing Postman Collections** - Validate your API flows
- **Debugging HTTP Requests** - See exactly what's being sent
- **Learning REST APIs** - Simple CRUD operations
- **Mock API Responses** - Prototype before building real backend
- **CI/CD Testing** - Lightweight test server for pipelines

## 🤝 Contributing

This project was created as part of the **BugRewind PM Copilot** hackathon project, showcasing:
- Automated PR generation using **Snowflake Cortex AI**
- PM-to-Engineer workflow automation with **Postman Flows**
- Real-time code analysis with **Ripgrep API**

## 📄 License

MIT License - feel free to use this in your own projects!

## 🙏 Acknowledgments

Built with:
- **Express.js** - Fast, unopinionated web framework
- **Snowflake Cortex** - AI-powered PR generation
- **Postman Flows** - Workflow orchestration
- **Ripgrep** - Lightning-fast code search

---

**Made with ❤️ by the BugRewind Team**
