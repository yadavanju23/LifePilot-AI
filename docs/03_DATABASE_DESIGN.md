# 📄 Database Design Document

# Database Design

## Project Name

LifePilot AI

---

# Introduction

The database is one of the most important parts of LifePilot AI.

It stores all application data permanently and allows users to securely manage their information.

We will use **PostgreSQL** as our primary relational database because it is reliable, scalable, open-source, and widely used in production applications.

---

# Database Overview

The database will store information related to:

- Users
- Notes
- AI Chat History
- Uploaded Documents
- Document Chunks
- AI Conversations
- User Sessions

---

# Database Tables

## 1. Users

Purpose

Stores user account information.

### Fields

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | UUID | Primary Key |
| full_name | VARCHAR(100) | User's Full Name |
| email | VARCHAR(150) | Unique Email |
| password_hash | TEXT | Encrypted Password |
| profile_image | TEXT | Profile Image URL |
| created_at | TIMESTAMP | Account Creation Time |
| updated_at | TIMESTAMP | Last Updated Time |

---

## 2. Notes

Purpose

Stores personal notes created by users.

### Fields

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | UUID | Primary Key |
| user_id | UUID | Foreign Key |
| title | VARCHAR(255) | Note Title |
| content | TEXT | Note Content |
| created_at | TIMESTAMP | Created Time |
| updated_at | TIMESTAMP | Updated Time |

---

## 3. Documents

Purpose

Stores uploaded document information.

### Fields

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | UUID | Primary Key |
| user_id | UUID | Foreign Key |
| file_name | VARCHAR(255) | Original File Name |
| file_path | TEXT | Storage Path |
| file_size | BIGINT | File Size |
| file_type | VARCHAR(50) | PDF, DOCX, TXT |
| uploaded_at | TIMESTAMP | Upload Time |

---

## 4. AI Chats

Purpose

Stores conversation history.

### Fields

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | UUID | Primary Key |
| user_id | UUID | Foreign Key |
| user_message | TEXT | User Question |
| ai_response | TEXT | AI Reply |
| created_at | TIMESTAMP | Chat Time |

---

## 5. Document Chunks

Purpose

Stores text chunks extracted from uploaded PDFs.

These chunks will later be converted into embeddings and stored in ChromaDB.

### Fields

| Column | Data Type | Description |
|---------|-----------|-------------|
| id | UUID | Primary Key |
| document_id | UUID | Foreign Key |
| chunk_text | TEXT | Extracted Text |
| chunk_index | INTEGER | Chunk Number |

---

# Database Relationships

```
Users
│
├── Notes
│
├── Documents
│      │
│      └── Document Chunks
│
└── AI Chats
```

---

# Relationship Explanation

### One User

can create

- Multiple Notes
- Multiple Documents
- Multiple AI Chats

### One Document

contains

- Multiple Document Chunks

This is called a **One-to-Many Relationship**.

---

# Primary Keys

Every table contains a unique Primary Key (`id`).

Purpose:

- Unique Identification
- Fast Searching
- Relationship Management

---

# Foreign Keys

Foreign Keys connect tables together.

Example:

Notes → user_id → Users.id

This ensures every note belongs to a valid user.

---

# Why PostgreSQL?

Advantages:

- Open Source
- ACID Compliant
- Highly Scalable
- Strong Security
- Excellent FastAPI Support
- Widely Used in Industry

---

# Why ChromaDB?

PostgreSQL stores structured data.

ChromaDB stores vector embeddings.

ChromaDB enables:

- Semantic Search
- Similarity Search
- Retrieval-Augmented Generation (RAG)

---

# Future Tables

The following tables may be added in future versions:

- OCR History
- AI Writing History
- Voice Notes
- Tasks
- Calendar Events
- Notifications
- Settings
- User Preferences

---

# Database Design Principles

The database is designed to be:

- Scalable
- Secure
- Normalized
- Easy to Maintain
- Production Ready

---

# Conclusion

The database architecture follows relational database principles using PostgreSQL for structured data and ChromaDB for AI-powered semantic search.

This hybrid database design provides both traditional data storage and intelligent document retrieval capabilities.