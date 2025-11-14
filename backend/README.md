# Ekam Everyday - Backend API

A Node.js + Express REST API for the Ekam Everyday Yoga App with MongoDB integration, JWT authentication, and Socket.IO real-time updates.

## Prerequisites

- **Node.js** v14+ (https://nodejs.org/)
- **MongoDB** running locally or Atlas connection string (https://www.mongodb.com/)
- **npm** (comes with Node.js)

## Installation

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file** (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your MongoDB URI and JWT secret:
   ```
   MONGO_URI=mongodb://localhost:27017/ekam-everyday
   JWT_SECRET=your_secure_jwt_secret_here
   NODE_ENV=development
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   ```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The API will run on `http://localhost:5000`

## Database Seeding

Populate MongoDB with sample data (admin user, 3 sample sequences):

```bash
npm run seed
```

**Seeded Test Accounts:**
- **Admin:** admin@example.com / Admin@123
- **User:** user@example.com / User@123

## API Endpoints

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | Public | Create new user account |
| POST | `/api/auth/login` | Public | Login and get JWT token |
| GET | `/api/auth/me` | Private | Get current user info |

### Sequences

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/sequences` | Public | Get all sequences (with filters) |
| GET | `/api/sequences/:id` | Public | Get sequence by ID |
| POST | `/api/sequences` | Admin | Create new sequence |
| PUT | `/api/sequences/:id` | Admin | Update sequence |
| DELETE | `/api/sequences/:id` | Admin | Delete sequence |

### Query Filters (GET /api/sequences)

```
?duration=20&intensity=Easy
```

- `duration`: Filter by duration in minutes (20, 30, 40)
- `intensity`: Filter by intensity (Easy, Medium, Hard)

## Example API Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "password": "Password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin@123"
  }'
```

### Get All Sequences with Filter
```bash
curl http://localhost:5000/api/sequences?duration=20&intensity=Easy
```

### Create Sequence (Admin Only)
```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Evening Flow",
    "description": "Relaxing sequence for evening practice",
    "intensity": "Easy",
    "asanas": [
      {
        "name": "Tadasana",
        "description": "Mountain pose",
        "duration": 60
      },
      {
        "name": "Shavasana",
        "description": "Corpse pose",
        "duration": 240
      }
    ]
  }'
```

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: 'user' | 'admin',
  createdAt: Date,
  updatedAt: Date
}
```

### Sequence Model
```javascript
{
  name: String,
  description: String,
  duration: Number (seconds, auto-calculated),
  intensity: 'Easy' | 'Medium' | 'Hard',
  asanas: [{
    name: String,
    description: String,
    duration: Number (seconds)
  }],
  createdBy: ObjectId (User),
  createdAt: Date,
  updatedAt: Date
}
```

## Features

✅ JWT-based authentication  
✅ Role-based access control (User/Admin)  
✅ Bcrypt password hashing  
✅ MongoDB integration with Mongoose  
✅ Auto-calculated sequence duration from asanas  
✅ Socket.IO real-time sequence updates  
✅ CORS enabled for frontend  
✅ Comprehensive error handling  

## Folder Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js              # User schema with auth methods
│   └── Sequence.js          # Sequence schema with pre-save hooks
├── controllers/
│   ├── authController.js    # Auth logic
│   └── sequenceController.js # Sequence CRUD logic
├── routes/
│   ├── auth.js              # Auth endpoints
│   └── sequences.js         # Sequence endpoints
├── middleware/
│   ├── authMiddleware.js    # JWT verification
│   └── adminMiddleware.js   # Admin role check
├── seed/
│   └── seedAsanas.js        # Database seeding script
├── server.js                # Express app + Socket.IO
├── package.json
├── .env.example
└── README.md
```

## MongoDB Setup

### Option 1: Local MongoDB
```bash
# On Windows (with MongoDB Community installed):
mongod

# On macOS with Homebrew:
brew services start mongodb-community
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string and add to `.env`:
   ```
   MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/ekam-everyday
   ```

## Production Considerations

- **Rate Limiting:** Install `express-rate-limit` to prevent abuse
- **Input Validation:** Use `joi` or `express-validator` for strict validation
- **Environment Variables:** Never commit `.env` to git; use secure secrets manager
- **HTTPS:** Deploy with SSL/TLS certificates
- **CORS:** Restrict to specific frontend domain
- **Password Reset:** Implement password recovery flow with email verification
- **Logging:** Add Winston or Pino for structured logging
- **Monitoring:** Use APM tools (New Relic, DataDog) to monitor performance
- **Database Backups:** Enable automatic MongoDB backups

## Support

For issues or questions, refer to the main README.md in the project root.
