# HR Policy Assistant

An AI-powered HR Policy Assistant that helps employees find accurate answers to company HR policy questions using a document-grounded Retrieval-Augmented Generation (RAG) pipeline.

The platform combines a Django REST Framework backend, a React and TypeScript frontend, PostgreSQL, and Google Gemini to provide an interactive HR knowledge assistant.

## Overview

HR Policy Assistant provides a centralized platform for managing HR policy documents and helping employees retrieve relevant information through natural-language questions.

HR administrators can manage employee accounts and policy documents, while employees can interact with an AI chatbot, review conversation history, and access supporting document references.

## Key Features

### HR Administration
- Secure HR administrator authentication.
- Create and manage employee accounts.
- Upload, view, and delete HR policy PDF documents.
- Manage the policy knowledge base.
- Access employee activity and chat history where authorized.

### Employee Experience
- Secure employee login.
- Personal profile and password management.
- AI-powered HR policy chatbot.
- Create and revisit conversations.
- View relevant policy documents and supporting references.
- Access document names, page numbers, and relevant excerpts where available.

### AI and RAG
- PDF text extraction using PyMuPDF.
- Sentence-aware text chunking with overlap.
- Embedding generation using Google Gemini.
- Similarity-based retrieval of relevant document chunks.
- Context-grounded answer generation.
- Source references to support generated answers.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Routing | React Router |
| Backend | Python, Django, Django REST Framework |
| Database | PostgreSQL |
| Authentication | Django authentication, SimpleJWT |
| AI | Google Gemini API |
| PDF Processing | PyMuPDF |
| RAG | Custom Python implementation |
| Containerization | Docker, Docker Compose |

## Architecture

```text
                 EMPLOYEE / HR ADMIN
                         |
                         v
              React + TypeScript Frontend
                         |
                         v
                Django REST Framework
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
    Authentication   Document       Chat API
       & RBAC         Management        |
          |              |              |
          |              v              v
          |        PDF Processing   RAG Pipeline
          |              |              |
          +--------------+--------------+
                         |
                         v
                    PostgreSQL
                         |
                         v
                  Google Gemini API
             (Embeddings and Generation)
```

## RAG Pipeline

The application uses a custom Retrieval-Augmented Generation pipeline.

```text
HR administrator uploads a policy PDF
                 |
                 v
       Extract text using PyMuPDF
                 |
                 v
       Split text into chunks
                 |
                 v
      Generate text embeddings
                 |
                 v
       Store chunks and metadata
                 |
                 v
       Employee submits a question
                 |
                 v
       Generate question embedding
                 |
                 v
       Calculate cosine similarity
                 |
                 v
       Retrieve relevant document chunks
                 |
                 v
       Build a context-grounded prompt
                 |
                 v
       Generate answer using Gemini
                 |
                 v
       Return answer and source references
```

The retrieval implementation uses Python-based cosine similarity and PostgreSQL JSONB storage. The repository also contains optional pgvector-related configuration and utilities.

The RAG implementation is designed to:
- Ground answers in retrieved policy content.
- Avoid inventing policy information when the retrieved context is insufficient.
- Return document references and page information where available.

## Project Structure

```text
HR_Policy_Assistant/
|
├── backend/
│   ├── accounts/
│   ├── chat/
│   ├── documents/
│   ├── embeddings/
│   ├── rag/
│   ├── vector/
│   ├── hrproject/
│   ├── requirements.txt
│   └── manage.py
|
├── frontend/
│   └── hr-frontend/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── vite.config.ts
|
├── docker/
├── hr_policies/
├── docker-compose.yml
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.12 or compatible version supported by the backend dependencies.
- Node.js and npm.
- PostgreSQL.
- Google Gemini API key.
- Git.

Docker can also be used where the provided configuration supports your environment.

### 1. Clone the Repository

```bash
git clone https://github.com/favas-fv8/HR_Policy_Assistant.git
cd HR_Policy_Assistant
```

### 2. Configure the Backend

```bash
cd backend
python -m venv venv
```

Activate the virtual environment.

**Windows:**
```bash
venv\Scripts\activate
```

**macOS / Linux:**
```bash
source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create your environment file using the provided example:

```bash
cp .env.example .env
```

On Windows Command Prompt, you can use:

```cmd
copy .env.example .env
```

Configure your database credentials, Django settings, and Gemini API key in the environment file.

### 3. Configure the Database

Create the PostgreSQL database using your PostgreSQL account:

```sql
CREATE DATABASE hr_assistant;
```

Apply Django migrations:

```bash
python manage.py migrate
```

Create an administrator account:

```bash
python manage.py createsuperuser
```

### 4. Start the Backend

```bash
python manage.py runserver
```

The development API server will normally be available at:

```text
http://127.0.0.1:8000/
```

### 5. Start the Frontend

Open another terminal:

```bash
cd frontend/hr-frontend
npm install
npm run dev
```

Use the local URL printed by Vite in your terminal.

For production build verification:

```bash
npm run build
```

## Environment Variables

Use the supplied `.env.example` files as the reference for configuration.

Typical backend configuration includes:

| Variable | Purpose |
|---|---|
| `POSTGRES_DB` | PostgreSQL database name |
| `POSTGRES_USER` | Database username |
| `POSTGRES_PASSWORD` | Database password |
| `POSTGRES_HOST` | Database host |
| `POSTGRES_PORT` | Database port |
| `GEMINI_API_KEY` | Google Gemini API key |
| `DJANGO_SECRET_KEY` | Django secret key |
| `DJANGO_DEBUG` | Debug configuration |
| `DJANGO_ALLOWED_HOSTS` | Allowed hostnames |

Frontend configuration uses Vite environment variables, including the API base URL.

**Security:** Never commit real API keys, database passwords, production secret keys, or private HR documents to a public repository.

## API Overview

The backend exposes REST API functionality for the following areas:

| Module | Purpose |
|---|---|
| Authentication | Token creation, refresh, and logout |
| Accounts | User management and profile operations |
| Documents | HR policy document management |
| RAG | Document retrieval and AI question answering |
| Chat | Conversations and message handling |

The documented API routes use the `/api/v1/` prefix. Refer to the backend implementation for the current request and response schemas.

## Testing and Quality Checks

### Backend

Run these commands from the `backend/` directory:

```bash
python manage.py check
python manage.py makemigrations --check --dry-run
python manage.py test
```

### Frontend

Run these commands from `frontend/hr-frontend/`:

```bash
npm run lint
npm run build
```

## Security Considerations

- Role-based permissions distinguish HR administrators from employees.
- Sensitive API operations should be protected by backend permission checks.
- Gemini credentials must remain on the backend.
- Uploaded documents should be validated and handled securely.
- Production deployments should use secure environment configuration and HTTPS.

## Current Project Status

The repository contains a Django REST Framework backend, a React and TypeScript frontend, PostgreSQL integration, and a custom Gemini-powered RAG implementation.

The project includes authentication, employee and document management, chat functionality, and AI-based policy retrieval.

For implementation details, consult the source code and configuration files in the repository.

## Future Improvements

Potential areas for further development include:

- Automated backend and frontend CI checks.
- Expanded automated tests and integration coverage.
- Improved document-processing and retrieval evaluation.
- Production deployment and monitoring.
- Additional security and performance testing.

## License

This project is intended to be distributed under the MIT License. See the `LICENSE` file in the repository for the license terms.

---

**Built with Django, React, PostgreSQL, and Google Gemini.**