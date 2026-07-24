# 📄 API Design Document

# API Design

## Project Name

LifePilot AI

---

# Introduction

The API (Application Programming Interface) acts as a communication bridge between the frontend (React) and backend (FastAPI).

The frontend sends requests to the backend through APIs, and the backend processes those requests, communicates with the database or AI services, and returns responses.

All APIs will follow RESTful API standards.

---

# Base URL

During Development

```
http://localhost:8000/api/v1
```

Production

```
https://api.lifepilotai.com/api/v1
```

---

# API Response Format

## Success Response

```json
{
    "success": true,
    "message": "Operation completed successfully.",
    "data": {}
}
```

---

## Error Response

```json
{
    "success": false,
    "message": "Something went wrong.",
    "error": {}
}
```

---

# Authentication APIs

## Register User

**Method**

POST

**Endpoint**

```
/auth/register
```

**Purpose**

Create a new user account.

---

## Login

**Method**

POST

**Endpoint**

```
/auth/login
```

**Purpose**

Authenticate the user and return a JWT access token.

---

## Logout

**Method**

POST

**Endpoint**

```
/auth/logout
```

**Purpose**

End the current user session.

---

## Get User Profile

**Method**

GET

**Endpoint**

```
/auth/profile
```

**Purpose**

Return logged-in user information.

---

# Notes APIs

## Create Note

POST

```
/notes
```

---

## Get All Notes

GET

```
/notes
```

---

## Get Note by ID

GET

```
/notes/{note_id}
```

---

## Update Note

PUT

```
/notes/{note_id}
```

---

## Delete Note

DELETE

```
/notes/{note_id}
```

---

# AI Chat APIs

## Chat with AI

POST

```
/ai/chat
```

Purpose

Send a prompt to the AI model and receive a response.

---

## Get Chat History

GET

```
/ai/history
```

---

## Delete Chat History

DELETE

```
/ai/history
```

---

# Document APIs

## Upload Document

POST

```
/documents/upload
```

Purpose

Upload PDF or text documents.

---

## Get Documents

GET

```
/documents
```

---

## Delete Document

DELETE

```
/documents/{document_id}
```

---

# RAG APIs

## Generate Embeddings

POST

```
/rag/embed
```

Purpose

Convert uploaded document into embeddings.

---

## Ask Question

POST

```
/rag/ask
```

Purpose

Answer questions using uploaded documents.

---

# Search APIs

## Universal Search

GET

```
/search?q=keyword
```

Purpose

Search notes, documents, and AI conversations.

---

# Dashboard APIs

## Dashboard Statistics

GET

```
/dashboard
```

Purpose

Return dashboard summary.

Example:

- Total Notes
- Total Documents
- Total Chats
- Recent Activity

---

# Health Check API

GET

```
/health
```

Purpose

Check if the backend server is running.

Example Response

```json
{
    "status": "healthy"
}
```

---

# API Authentication

Protected APIs require JWT Authentication.

Authorization Header

```
Authorization: Bearer <JWT_TOKEN>
```

---

# HTTP Status Codes

| Code | Meaning |
|-------|---------|
| 200 | Success |
| 201 | Resource Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Resource Not Found |
| 422 | Validation Error |
| 500 | Internal Server Error |

---

# API Versioning

Current Version

```
v1
```

Future versions

```
v2
v3
```

Versioning allows new features without breaking older applications.

---

# Security

The API will use:

- JWT Authentication
- Password Hashing
- Request Validation
- CORS Protection
- Rate Limiting (Future)
- HTTPS in Production

---

# API Modules

The backend API is divided into the following modules:

- Authentication API
- Notes API
- AI Chat API
- Document API
- RAG API
- Search API
- Dashboard API

This modular design keeps the backend clean, scalable, and easy to maintain.

---

# Conclusion

The LifePilot AI API follows RESTful principles and provides a structured interface for communication between the frontend, backend, databases, and AI services.

The API is designed to be secure, scalable, modular, and production-ready.