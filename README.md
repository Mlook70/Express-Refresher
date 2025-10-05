# Express Refresher

A lightweight REST API built with Express.js demonstrating core concepts including middleware, routing, error handling, and CRUD operations.

## 📋 Overview

This project is a learning-focused Express.js application that implements a simple posts API. It showcases fundamental Express concepts and best practices for building RESTful APIs with clean architecture and proper error handling.

## ✨ Features

- **RESTful API** - Full CRUD operations for posts
- **Custom Middleware** - Logger, error handling, and 404 handler
- **Modern JavaScript** - ES6+ modules and async/await patterns
- **Request Parsing** - JSON and URL-encoded body parsing
- **Colorized Logging** - Console output with color-coded HTTP methods
- **Error Management** - Centralized error handling with custom status codes
- **Query Parameters** - Support for limiting results

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Mlook70/Express-Refresher.git
cd express-refresher
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory (optional):
```env
PORT=8000
```

4. Start the development server:
```bash
npm run dev
```

The server will start on `http://localhost:8000`

## 📚 API Endpoints

### Posts

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| GET | `/api/posts` | Get all posts | - |
| GET | `/api/posts?limit=2` | Get limited posts | - |
| GET | `/api/posts/:id` | Get single post | - |
| POST | `/api/posts` | Create new post | `{ "title": "string" }` |
| PUT | `/api/posts/:id` | Update post | `{ "title": "string" }` |
| DELETE | `/api/posts/:id` | Delete post | - |

### Example Requests

**Get all posts:**
```bash
curl http://localhost:8000/api/posts
```

**Create a post:**
```bash
curl -X POST http://localhost:8000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"title": "My New Post"}'
```

**Update a post:**
```bash
curl -X PUT http://localhost:8000/api/posts/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Title"}'
```

**Delete a post:**
```bash
curl -X DELETE http://localhost:8000/api/posts/1
```

## 🏗️ Project Structure

```
express-refresher/
├── controllers/
│   └── postsController.js    # Request handlers for posts
├── middleware/
│   ├── error.js              # Error handling middleware
│   ├── logger.js             # Request logging middleware
│   └── notFound.js           # 404 handler middleware
├── routes/
│   └── posts.js              # Posts route definitions
├── .env                      # Environment variables
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
└── server.js                # Application entry point
```

## 🛠️ Technologies Used

- **Express.js 5.1.0** - Fast, minimalist web framework
- **Colors 1.4.0** - Console color output
- **ES6 Modules** - Modern JavaScript module system
- **Node.js --watch** - Built-in file watching for development

## 🔧 Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with auto-reload and environment variables

## 🎯 Key Concepts Demonstrated

1. **MVC Architecture** - Separation of routes, controllers, and middleware
2. **Middleware Chain** - Logger → Routes → Not Found → Error Handler
3. **Error Handling** - Custom error objects with status codes
4. **RESTful Design** - Proper HTTP methods and status codes
5. **Request Validation** - Input validation with meaningful error messages
6. **Query Parameters** - Dynamic result limiting
7. **Modular Code** - Clean separation of concerns

## 🚦 Error Handling

The API returns structured error responses:

```json
{
  "message": "Post not found"
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Internal Server Error

## 📝 License

ISC

## 👤 Author : ABDULMALEK AKEL

Created as a learning project to understand Express.js fundamentals

## 🤝 Contributing

This is a learning project, but suggestions and improvements are welcome! Feel free to open an issue or submit a pull request.

---

**Note:** This project uses in-memory storage for posts. Data will reset when the server restarts. For production applications, integrate a database like MongoDB, PostgreSQL, or MySQL.