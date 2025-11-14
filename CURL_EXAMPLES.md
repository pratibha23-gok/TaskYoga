# Ekam Everyday - cURL API Examples

## Base URL

```
http://localhost:5000/api
```

## Authentication Endpoints

### Register New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Yogi",
    "email": "alice@example.com",
    "password": "SecurePass123"
  }'
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTFiMjM0YzVkZWYwMDAxMjM0NTY3OCIsImlhdCI6MTcwNTA5MzA3NiwiZXhwIjoxNzA1Njk3ODc2fQ.kH_tZ5w9...",
  "user": {
    "id": "65a1b234c5def00012345678",
    "name": "Alice Yogi",
    "email": "alice@example.com",
    "role": "user"
  }
}
```

### Login User

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "Admin@123"
  }'
```

### Get Current User (Protected)

```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Sequence Endpoints

### Get All Sequences

```bash
# Get all sequences
curl http://localhost:5000/api/sequences

# Filter by duration (20, 30, 40 minutes)
curl "http://localhost:5000/api/sequences?duration=20"

# Filter by intensity
curl "http://localhost:5000/api/sequences?intensity=Easy"

# Combined filters
curl "http://localhost:5000/api/sequences?duration=20&intensity=Easy"
```

**Response:**

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "65a1b234c5def00012345670",
      "name": "20-min Sequence — Easy",
      "description": "A gentle sequence for beginners",
      "duration": 1200,
      "intensity": "Easy",
      "asanas": [
        {
          "_id": "65a1b234c5def00012345671",
          "name": "Tadasana",
          "description": "Mountain pose",
          "duration": 240
        }
      ],
      "createdBy": {
        "_id": "65a1b234c5def00012345672",
        "name": "Admin User",
        "email": "admin@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### Get Single Sequence

```bash
curl http://localhost:5000/api/sequences/65a1b234c5def00012345670
```

### Create Sequence (Admin Only)

```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Evening Wind Down",
    "description": "Relaxing sequence for better sleep",
    "intensity": "Easy",
    "asanas": [
      {
        "name": "Tadasana",
        "description": "Stand tall and ground your energy",
        "duration": 180
      },
      {
        "name": "Cat Cow",
        "description": "Warm up the spine with gentle flow",
        "duration": 240
      },
      {
        "name": "Child Pose",
        "description": "Rest and restore your mind",
        "duration": 300
      },
      {
        "name": "Legs Up Wall",
        "description": "Calming inversion pose",
        "duration": 300
      },
      {
        "name": "Shavasana",
        "description": "Final relaxation - complete peace",
        "duration": 180
      }
    ]
  }'
```

### Update Sequence (Admin Only)

```bash
curl -X PUT http://localhost:5000/api/sequences/65a1b234c5def00012345670 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Updated Sequence Name",
    "description": "Updated description",
    "intensity": "Medium",
    "asanas": [
      {
        "name": "New Asana",
        "description": "New description",
        "duration": 300
      }
    ]
  }'
```

### Delete Sequence (Admin Only)

```bash
curl -X DELETE http://localhost:5000/api/sequences/65a1b234c5def00012345670 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Error Responses

### 401 Unauthorized (Invalid/Missing Token)

```bash
curl http://localhost:5000/api/auth/me
```

**Response:**

```json
{
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden (User is not Admin)

```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Authorization: Bearer USER_TOKEN" \
  -d {...}
```

**Response:**

```json
{
  "message": "Not authorized as admin"
}
```

### 404 Not Found

```bash
curl http://localhost:5000/api/sequences/nonexistentid
```

**Response:**

```json
{
  "message": "Sequence not found"
}
```

### 400 Bad Request

```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Authorization: Bearer TOKEN" \
  -d '{"name": "Test"}'
```

**Response:**

```json
{
  "message": "Please provide name, intensity, and at least one asana"
}
```

---

## Tips for Testing

### 1. Save Token to Variable (macOS/Linux)

```bash
TOKEN=$(curl -s -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin@123"}' | jq -r '.token')

echo $TOKEN

# Use in subsequent requests
curl http://localhost:5000/api/sequences \
  -H "Authorization: Bearer $TOKEN"
```

### 2. Pretty Print JSON Response

```bash
curl -s http://localhost:5000/api/sequences | jq '.'
```

### 3. Save Response to File

```bash
curl http://localhost:5000/api/sequences > sequences.json
```

### 4. Show Response Headers

```bash
curl -i http://localhost:5000/api/sequences
```

### 5. Test with Different Content-Type

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d @- << 'EOF'
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
EOF
```

---

## Postman Collection

Import this JSON into Postman:

**File:** `POSTMAN_COLLECTION.json` (see separate file)

Steps:

1. Open Postman
2. Click "Import"
3. Choose "Postman Collection"
4. Select the JSON file
5. Collection is ready to use with pre-set variables

---

## Useful Variables

```bash
# Set base URL
BASE_URL="http://localhost:5000/api"

# Set JWT token from login response
TOKEN="your_jwt_token_here"

# Set sequence ID for testing
SEQ_ID="65a1b234c5def00012345670"

# Use in requests
curl -H "Authorization: Bearer $TOKEN" \
  "$BASE_URL/sequences/$SEQ_ID"
```

---

## Common Workflows

### Workflow 1: Register, Login, Create Sequence

```bash
# 1. Register
REGISTER_RESPONSE=$(curl -s -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Yogi",
    "email": "newyogi@example.com",
    "password": "Password123"
  }')

TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.token')

# 2. Create sequence (if user is promoted to admin)
curl -X POST http://localhost:5000/api/sequences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"name":"My Sequence","intensity":"Easy","asanas":[...]}'
```

### Workflow 2: Search Sequences by Criteria

```bash
# Get all Easy sequences that are 20 minutes
curl "http://localhost:5000/api/sequences?duration=20&intensity=Easy" | jq '.data[] | {name, intensity, duration}'
```

### Workflow 3: Verify Admin Access

```bash
TOKEN="admin_token_here"

# Try to create sequence
curl -X POST http://localhost:5000/api/sequences \
  -H "Authorization: Bearer $TOKEN" \
  -d '...' && echo "✓ Admin access granted" || echo "✗ Denied"
```

---

Happy testing! 🧘
