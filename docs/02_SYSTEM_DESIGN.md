# 📄 System Design Document

# System Design

## Project Name

LifePilot AI

---

# Introduction

LifePilot AI follows a modern client-server architecture.

The application is divided into multiple independent components where each component has its own responsibility.

This architecture makes the application scalable, maintainable, and easy to understand.

---

# System Architecture

```
                User
                  │
                  ▼
        React Frontend (UI)
                  │
          HTTP / REST API
                  │
                  ▼
        FastAPI Backend
                  │
    ┌─────────────┼─────────────┐
    │             │             │
    ▼             ▼             ▼
PostgreSQL    ChromaDB     File Storage
    │
    ▼
AI Service (Gemini/OpenRouter)
```

---

# System Components

## 1. User

The user interacts with the application using a web browser.

Users can:

- Register
- Login
- Create notes
- Upload documents
- Chat with AI
- Search documents

---

## 2. Frontend

Technology

- React
- Tailwind CSS

Responsibilities

- Display user interface
- Collect user input
- Send API requests
- Display responses
- Manage navigation

The frontend never communicates directly with the database.

---

## 3. Backend

Technology

- FastAPI

Responsibilities

- Handle API requests
- Authenticate users
- Process business logic
- Connect databases
- Connect AI services
- Return responses

The backend acts as the brain of the application.

---

## 4. PostgreSQL Database

Purpose

Stores application data.

Examples

- User accounts
- Notes
- Chat history
- Uploaded file information

---

## 5. ChromaDB

Purpose

Stores vector embeddings generated from uploaded documents.

Used for:

- Semantic Search
- Retrieval-Augmented Generation (RAG)

---

## 6. File Storage

Stores uploaded files.

Examples

- PDF
- Images

Files will be stored locally during development.

Cloud storage can be added in future versions.

---

## 7. AI Service

The AI Service communicates with Large Language Models.

Supported Models

- Gemini
- OpenRouter

Responsibilities

- Generate responses
- Summarize documents
- Generate content
- Answer questions

---

# Data Flow

Example: User asks a question from an uploaded PDF.

Step 1

User uploads PDF.

↓

Step 2

Frontend sends PDF to Backend.

↓

Step 3

Backend stores PDF.

↓

Step 4

Backend extracts text.

↓

Step 5

Text is divided into chunks.

↓

Step 6

Embeddings are generated.

↓

Step 7

Embeddings are stored in ChromaDB.

↓

Step 8

User asks a question.

↓

Step 9

Relevant chunks are retrieved.

↓

Step 10

Question + Retrieved Context are sent to AI.

↓

Step 11

AI generates an answer.

↓

Step 12

Backend sends the answer to the frontend.

↓

Step 13

Frontend displays the response.

---

# Communication Flow

User

↓

Frontend

↓

Backend

↓

Database / AI Service

↓

Backend

↓

Frontend

↓

User

---

# Security

The application will use:

- JWT Authentication
- Password Hashing
- Input Validation
- Secure API Communication

---

# Benefits of this Architecture

- Easy to maintain
- Easy to scale
- Secure
- Modular
- Production Ready
- Easy to deploy

---

# Technologies Used

| Component | Technology |
|------------|------------|
| Frontend | React |
| Styling | Tailwind CSS |
| Backend | FastAPI |
| Database | PostgreSQL |
| Vector Database | ChromaDB |
| AI Framework | LangChain |
| AI Model | Gemini / OpenRouter |
| Authentication | JWT |
| Version Control | Git |
| Deployment | Docker |

---

# Conclusion

The LifePilot AI system follows a modular architecture where every component has a specific responsibility.

This separation improves scalability, maintainability, security, and future development.