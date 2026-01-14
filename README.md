# FeedbackFlow

Headless Feedback-as-a-Service for modern web apps.

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL

### 1. Setup Database

Create a PostgreSQL database:
```sql
CREATE DATABASE feedbackflow;
```

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
# Edit .env with your DATABASE_URL
```

### 3. Run Migrations

```bash
cd backend
npx prisma migrate dev --name init
```

### 4. Start Development Server

```bash
cd backend
npm run start:dev
```

The API runs at `http://localhost:3000`  
Swagger docs at `http://localhost:3000/api`

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register new user |
| POST | `/auth/login` | Login, get JWT |

### Projects (JWT required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/v1/projects` | List all projects |
| POST | `/v1/projects` | Create project |
| GET | `/v1/projects/:id` | Get project |
| PATCH | `/v1/projects/:id` | Update project |
| DELETE | `/v1/projects/:id` | Delete project |
| POST | `/v1/projects/:id/regenerate-key` | New API key |

### Feedback
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/v1/submissions` | API Key | Submit feedback |
| GET | `/v1/feedback/:projectId` | JWT | List feedback |
| GET | `/v1/feedback/:projectId/:id` | JWT | Get detail |
| PATCH | `/v1/feedback/:projectId/:id` | JWT | Update status |

---

## Integration Example

```javascript
// Submit feedback from your app
fetch('http://localhost:3000/v1/submissions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'YOUR_PROJECT_API_KEY'
  },
  body: JSON.stringify({
    type: 'BUG',
    title: 'Login button not working',
    content: 'Button does nothing on mobile',
    metadata: {
      url: window.location.href,
      browser: navigator.userAgent
    }
  })
});
```

---

## Project Structure

```
backend/
├── src/
│   ├── auth/          # JWT authentication
│   ├── projects/      # Project management
│   ├── feedback/      # Feedback submissions
│   ├── notifications/ # Email alerts
│   └── prisma/        # Database service
├── prisma/
│   └── schema.prisma  # Database schema
└── .env.example       # Environment template
```
