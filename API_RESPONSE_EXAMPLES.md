# API Response Examples

All responses follow a consistent JSON format. Below are examples of successful and error responses.

---

## Success Responses

### 1. Register User (201 Created)

**Request:**

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Sarah Chen",
  "email": "sarah@example.com",
  "password": "SecurePass123"
}
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTFiMjM0YzVkZWYwMDAxMjM0NTY3OCIsImlhdCI6MTcwNTA5MzA3NiwiZXhwIjoxNzA1Njk3ODc2fQ.kH_tZ5w9XmJ8pL2nO4aB5cD6eF9gH1iK3jL5mN7oP0q",
  "user": {
    "id": "65a1b234c5def00012345678",
    "name": "Sarah Chen",
    "email": "sarah@example.com",
    "role": "user"
  }
}
```

---

### 2. Login User (200 OK)

**Request:**

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTFiMjM0YzVkZWYwMDAxMjM0NTY3MCIsImlhdCI6MTcwNTA5MzA3NiwiZXhwIjoxNzA1Njk3ODc2fQ.mJ_uZ5w9XmJ8pL2nO4aB5cD6eF9gH1iK3jL5mN7oP0r",
  "user": {
    "id": "65a1b234c5def00012345670",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

---

### 3. Get Current User (200 OK)

**Request:**

```bash
GET /api/auth/me
Authorization: Bearer [JWT_TOKEN]
```

**Response:**

```json
{
  "success": true,
  "user": {
    "_id": "65a1b234c5def00012345670",
    "name": "Admin User",
    "email": "admin@example.com",
    "role": "admin",
    "createdAt": "2024-01-15T08:30:00.000Z",
    "updatedAt": "2024-01-15T08:30:00.000Z"
  }
}
```

---

### 4. Get All Sequences (200 OK)

**Request:**

```bash
GET /api/sequences?duration=20&intensity=Easy
```

**Response:**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "65a1b234c5def00012345680",
      "name": "20-min Sequence — Easy",
      "description": "A gentle and beginner-friendly 20-minute yoga sequence perfect for relaxation and flexibility.",
      "duration": 1200,
      "intensity": "Easy",
      "asanas": [
        {
          "_id": "65a1b234c5def00012345681",
          "name": "Tadasana (Mountain Pose)",
          "description": "Stand with feet together, grounding energy through all four corners of your feet.",
          "duration": 240
        },
        {
          "_id": "65a1b234c5def00012345682",
          "name": "Cat-Cow Stretch",
          "description": "Flow between cat and cow poses to warm up the spine and release tension.",
          "duration": 240
        },
        {
          "_id": "65a1b234c5def00012345683",
          "name": "Downward Dog",
          "description": "Classic inversion to build strength and flexibility in shoulders and hamstrings.",
          "duration": 240
        },
        {
          "_id": "65a1b234c5def00012345684",
          "name": "Child's Pose",
          "description": "Restorative pose to calm the mind and gently stretch the back.",
          "duration": 240
        },
        {
          "_id": "65a1b234c5def00012345685",
          "name": "Shavasana (Corpse Pose)",
          "description": "Final relaxation pose to integrate the benefits of your practice.",
          "duration": 240
        }
      ],
      "createdBy": {
        "_id": "65a1b234c5def00012345670",
        "name": "Admin User",
        "email": "admin@example.com"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 5. Get Single Sequence (200 OK)

**Request:**

```bash
GET /api/sequences/65a1b234c5def00012345680
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65a1b234c5def00012345680",
    "name": "20-min Sequence — Easy",
    "description": "A gentle and beginner-friendly 20-minute yoga sequence...",
    "duration": 1200,
    "intensity": "Easy",
    "asanas": [
      {
        "_id": "65a1b234c5def00012345681",
        "name": "Tadasana (Mountain Pose)",
        "description": "Stand with feet together...",
        "duration": 240
      }
    ],
    "createdBy": {
      "_id": "65a1b234c5def00012345670",
      "name": "Admin User",
      "email": "admin@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 6. Create Sequence (201 Created)

**Request:**

```bash
POST /api/sequences
Authorization: Bearer [ADMIN_TOKEN]
Content-Type: application/json

{
  "name": "Evening Relaxation",
  "description": "A calming sequence for evening practice",
  "intensity": "Easy",
  "asanas": [
    {
      "name": "Supported Child's Pose",
      "description": "Restorative forward fold",
      "duration": 300
    },
    {
      "name": "Legs Up Wall",
      "description": "Calming inversion",
      "duration": 300
    },
    {
      "name": "Reclined Butterfly",
      "description": "Hip opener while lying down",
      "duration": 300
    },
    {
      "name": "Spinal Twist",
      "description": "Gentle detox pose",
      "duration": 300
    },
    {
      "name": "Shavasana",
      "description": "Final relaxation",
      "duration": 300
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65a1b234c5def00012345690",
    "name": "Evening Relaxation",
    "description": "A calming sequence for evening practice",
    "duration": 1500,
    "intensity": "Easy",
    "asanas": [
      {
        "_id": "65a1b234c5def00012345691",
        "name": "Supported Child's Pose",
        "description": "Restorative forward fold",
        "duration": 300
      },
      {
        "_id": "65a1b234c5def00012345692",
        "name": "Legs Up Wall",
        "description": "Calming inversion",
        "duration": 300
      },
      {
        "_id": "65a1b234c5def00012345693",
        "name": "Reclined Butterfly",
        "description": "Hip opener while lying down",
        "duration": 300
      },
      {
        "_id": "65a1b234c5def00012345694",
        "name": "Spinal Twist",
        "description": "Gentle detox pose",
        "duration": 300
      },
      {
        "_id": "65a1b234c5def00012345695",
        "name": "Shavasana",
        "description": "Final relaxation",
        "duration": 300
      }
    ],
    "createdBy": {
      "_id": "65a1b234c5def00012345670",
      "name": "Admin User",
      "email": "admin@example.com"
    },
    "createdAt": "2024-01-15T14:45:00.000Z",
    "updatedAt": "2024-01-15T14:45:00.000Z"
  }
}
```

---

### 7. Update Sequence (200 OK)

**Request:**

```bash
PUT /api/sequences/65a1b234c5def00012345680
Authorization: Bearer [ADMIN_TOKEN]
Content-Type: application/json

{
  "name": "20-min Sequence — Easy (Updated)",
  "description": "Updated description",
  "intensity": "Easy",
  "asanas": [
    {
      "name": "Tadasana",
      "description": "Mountain pose",
      "duration": 240
    }
  ]
}
```

**Response:**

```json
{
  "success": true,
  "data": {
    "_id": "65a1b234c5def00012345680",
    "name": "20-min Sequence — Easy (Updated)",
    "description": "Updated description",
    "duration": 240,
    "intensity": "Easy",
    "asanas": [
      {
        "_id": "65a1b234c5def00012345681",
        "name": "Tadasana",
        "description": "Mountain pose",
        "duration": 240
      }
    ],
    "createdBy": {
      "_id": "65a1b234c5def00012345670",
      "name": "Admin User",
      "email": "admin@example.com"
    },
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T15:00:00.000Z"
  }
}
```

---

### 8. Delete Sequence (200 OK)

**Request:**

```bash
DELETE /api/sequences/65a1b234c5def00012345690
Authorization: Bearer [ADMIN_TOKEN]
```

**Response:**

```json
{
  "success": true,
  "message": "Sequence deleted",
  "data": {
    "_id": "65a1b234c5def00012345690",
    "name": "Evening Relaxation",
    "duration": 1500,
    "intensity": "Easy"
  }
}
```

---

## Error Responses

### 400 Bad Request - Missing Fields

**Request:**

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Jane Doe"
}
```

**Response:**

```json
{
  "message": "Please provide all required fields"
}
```

---

### 401 Unauthorized - Invalid Credentials

**Request:**

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "WrongPassword"
}
```

**Response:**

```json
{
  "message": "Invalid email or password"
}
```

---

### 401 Unauthorized - Missing or Invalid Token

**Request:**

```bash
GET /api/auth/me
(no Authorization header)
```

**Response:**

```json
{
  "message": "Not authorized to access this route"
}
```

---

### 403 Forbidden - User Not Admin

**Request:**

```bash
POST /api/sequences
Authorization: Bearer [USER_TOKEN]
Content-Type: application/json

{
  "name": "New Sequence",
  "intensity": "Easy",
  "asanas": [...]
}
```

**Response:**

```json
{
  "message": "Not authorized as admin"
}
```

---

### 404 Not Found - Sequence Doesn't Exist

**Request:**

```bash
GET /api/sequences/invalidid123
```

**Response:**

```json
{
  "message": "Sequence not found"
}
```

---

### 400 Bad Request - Invalid Asana Data

**Request:**

```bash
POST /api/sequences
Authorization: Bearer [ADMIN_TOKEN]
Content-Type: application/json

{
  "name": "Test",
  "intensity": "Easy",
  "asanas": [
    {
      "name": "Pose",
      "duration": "not_a_number"
    }
  ]
}
```

**Response:**

```json
{
  "message": "Each asana must have name and duration (in seconds)"
}
```

---

### 500 Internal Server Error

**Request:**

```bash
POST /api/sequences
(database connection fails)
```

**Response:**

```json
{
  "message": "Server error creating sequence"
}
```

---

## Response Status Codes

| Code | Meaning      | Example                         |
| ---- | ------------ | ------------------------------- |
| 200  | OK           | GET request successful          |
| 201  | Created      | POST endpoint successful        |
| 400  | Bad Request  | Missing or invalid fields       |
| 401  | Unauthorized | Invalid/missing JWT token       |
| 403  | Forbidden    | User lacks required permissions |
| 404  | Not Found    | Resource doesn't exist          |
| 500  | Server Error | Database or server issue        |

---

## Field Validation Rules

### User Fields

- **name**: String, required, max 50 chars
- **email**: String, required, valid email format, unique
- **password**: String, required, min 6 chars, hashed with bcrypt
- **role**: Enum: 'user' or 'admin'

### Sequence Fields

- **name**: String, required, max 100 chars
- **description**: String, optional, max 500 chars
- **intensity**: Enum: 'Easy', 'Medium', 'Hard' (required)
- **asanas**: Array of objects, required, min 1 asana

### Asana Fields

- **name**: String, required
- **description**: String, optional
- **duration**: Number, required, in seconds, min 1

---

## Sample Data Statistics

After seeding, database contains:

**Users:**

- 1 Admin (admin@example.com)
- 1 Regular User (user@example.com)

**Sequences:**

- 3 sequences (1 Easy, 1 Medium, 1 Hard)
- All sequences: 20 minutes (1200 seconds)
- Each with 5 asanas (240 seconds each)
- Total asanas: 15

---

## JWT Token Structure

**Decoded JWT Header:**

```json
{
  "alg": "HS256",
  "typ": "JWT"
}
```

**Decoded JWT Payload:**

```json
{
  "id": "65a1b234c5def00012345670",
  "iat": 1705318200,
  "exp": 1705923000
}
```

- `id`: MongoDB User ID
- `iat`: Issued at (timestamp)
- `exp`: Expires at (7 days later)

---

## Date Format

All dates use ISO 8601 format:

- **Format:** `YYYY-MM-DDTHH:mm:ss.000Z`
- **Example:** `2024-01-15T10:30:00.000Z`
- **Timezone:** UTC (Z suffix)

**Frontend should parse as:**

```javascript
const date = new Date("2024-01-15T10:30:00.000Z");
console.log(date.toLocaleDateString()); // 1/15/2024
```

---

## Common Integration Patterns

### Pattern 1: Login & Store Token

```javascript
// POST /api/auth/login
const response = await axios.post("/auth/login", credentials);
const { token, user } = response.data;

// Save for future requests
localStorage.setItem("authToken", token);
localStorage.setItem("user", JSON.stringify(user));
```

### Pattern 2: Attach Token to Requests

```javascript
// Axios interceptor
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Pattern 3: Handle Token Expiry

```javascript
// Axios interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);
```

---

**For more examples, see `CURL_EXAMPLES.md`**
