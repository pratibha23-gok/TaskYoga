# Setup & Installation Guide

## 🚀 System Requirements

- **Node.js**: v14.x or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js
- **MongoDB**: v4.4+ (Local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- **Git**: Optional (for version control)

---

## 📋 Step-by-Step Installation

### Step 1: MongoDB Setup (Choose One)

#### Option A: Local MongoDB (Recommended for Development)

**Windows:**

1. Download from: https://www.mongodb.com/try/download/community
2. Run installer and follow prompts
3. Start MongoDB:
   ```bash
   mongod
   ```
   (Terminal will show: `Listening on port 27017`)

**macOS (with Homebrew):**

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**

```bash
sudo apt-get install -y mongodb
sudo service mongod start
```

#### Option B: MongoDB Atlas (Cloud - Recommended for Production)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster (free tier available)
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/ekam-everyday`
5. Add to `backend/.env` as `MONGO_URI`

---

### Step 2: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env file with your configuration
# Windows: notepad .env
# macOS/Linux: nano .env
```

**Edit `backend/.env`:**

```env
MONGO_URI=mongodb://localhost:27017/ekam-everyday
JWT_SECRET=your_very_secure_jwt_secret_key_change_this_in_production
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173
```

**Seed Database:**

```bash
npm run seed
```

Output:

```
✓ Admin user created: admin@example.com
✓ Sample user created: user@example.com
✓ Easy sequence created: 20-min Sequence — Easy (1200s)
✓ Medium sequence created: 20-min Sequence — Medium (1200s)
✓ Hard sequence created: 20-min Sequence — Hard (1200s)
```

**Start Backend:**

```bash
npm run dev
```

Output:

```
🧘 Ekam Everyday Backend running on port 5000
📍 Environment: development
🔗 Frontend URL: http://localhost:5173
```

---

### Step 3: Frontend Setup (New Terminal)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create .env file (optional - defaults to localhost)
echo "VITE_API_URL=http://localhost:5000/api" > .env.local

# Start development server
npm run dev
```

Output:

```
  VITE v5.0.0  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Verification Checklist

- [ ] MongoDB running (`mongod` console or Atlas connected)
- [ ] Backend running on `http://localhost:5000`
  - [ ] Health check: `curl http://localhost:5000/api/health`
- [ ] Frontend running on `http://localhost:5173`
- [ ] Can access app in browser: `http://localhost:5173`
- [ ] Can see demo accounts in login form:
  - Admin: admin@example.com / Admin@123
  - User: user@example.com / User@123

---

## 🔑 Test Login

1. Go to `http://localhost:5173/login`
2. Use credentials:
   - **Email:** admin@example.com
   - **Password:** Admin@123
3. You should see home page with 3 sequences (Easy, Medium, Hard)

---

## 📁 Project Structure After Setup

```
TaskYoga/
├── backend/
│   ├── node_modules/         ← Installed dependencies
│   ├── .env                  ← Configuration (DO NOT commit)
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── node_modules/         ← Installed dependencies
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

---

## 🔧 Environment Variables Guide

### Backend (.env)

| Variable       | Example                                   | Required | Notes                            |
| -------------- | ----------------------------------------- | -------- | -------------------------------- |
| `MONGO_URI`    | `mongodb://localhost:27017/ekam-everyday` | ✅       | Database connection              |
| `JWT_SECRET`   | `your-secret-key-here`                    | ✅       | Min 20 characters for production |
| `NODE_ENV`     | `development`                             | ❌       | `development` or `production`    |
| `PORT`         | `5000`                                    | ❌       | Backend server port              |
| `FRONTEND_URL` | `http://localhost:5173`                   | ✅       | CORS whitelist                   |

### Frontend (.env.local)

| Variable       | Example                     | Required | Notes        |
| -------------- | --------------------------- | -------- | ------------ |
| `VITE_API_URL` | `http://localhost:5000/api` | ❌       | API base URL |

---

## 🚀 Run Both Services Simultaneously

### Option 1: Two Terminal Windows

**Terminal 1 (Backend):**

```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**

```bash
cd frontend
npm run dev
```

### Option 2: Using npm-run-all (Windows)

**One command to run both:**

```bash
# Install globally (one time)
npm install -g npm-run-all

# Run from project root
npm-run-all --parallel backend:dev frontend:dev
```

Add to `package.json` in root:

```json
{
  "scripts": {
    "backend:dev": "cd backend && npm run dev",
    "frontend:dev": "cd frontend && npm run dev",
    "dev": "npm-run-all --parallel backend:dev frontend:dev"
  }
}
```

### Option 3: Use Scripts

**Windows: Run `QUICK_START.bat`**

```bash
QUICK_START.bat
```

**Mac/Linux: Run `QUICK_START.sh`**

```bash
bash QUICK_START.sh
```

---

## 🧪 Test API Endpoints

### Using cURL (Command Line)

#### Get All Sequences

```bash
curl http://localhost:5000/api/sequences
```

#### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"admin@example.com\",\"password\":\"Admin@123\"}"
```

#### Create Sequence (Admin)

```bash
curl -X POST http://localhost:5000/api/sequences \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"name\":\"Test\",\"intensity\":\"Easy\",\"asanas\":[{\"name\":\"Pose\",\"duration\":300}]}"
```

### Using Postman

1. Download [Postman](https://www.postman.com/)
2. Import `POSTMAN_COLLECTION.json`
3. Set variables:
   - `BASE_URL`: `http://localhost:5000/api`
   - `JWT_TOKEN`: Paste token from login response
4. Test requests

---

## 🐛 Troubleshooting

### Error: "Cannot connect to MongoDB"

```bash
# Check if MongoDB is running
mongo --version

# Start MongoDB
# Windows: mongod
# macOS: brew services start mongodb-community
# Linux: sudo service mongod start

# Verify connection
mongo mongodb://localhost:27017
```

### Error: "Port 5000 already in use"

```bash
# Find process using port 5000
# Windows
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F

# Or change PORT in backend/.env
PORT=5001
```

### Error: "CORS error" or "Cannot reach backend"

- Ensure backend is running on correct port
- Check `FRONTEND_URL` in backend `.env`
- Verify frontend `VITE_API_URL` points to backend

### Error: "Invalid token" after login

- Clear browser localStorage: `localStorage.clear()`
- Re-login and copy new token

### Error: "Asana images not loading"

- Requires internet connection (loads from Unsplash)
- Images are optional - functionality works without them

---

## 📊 Database Verification

### Check MongoDB Data

**Using MongoDB Compass (GUI):**

1. Download: https://www.mongodb.com/products/compass
2. Connect to `mongodb://localhost:27017`
3. Browse `ekam-everyday` database
4. View `users` and `sequences` collections

**Using MongoDB Shell:**

```bash
mongo

# Use ekam-everyday database
use ekam-everyday

# View users
db.users.find()

# View sequences
db.sequences.find()

# Count documents
db.users.countDocuments()
db.sequences.countDocuments()
```

---

## 🎯 First Steps in App

1. **View Home:** http://localhost:5173

   - See 3 featured sequences (filtered by 20 minutes)
   - Try duration and intensity filters

2. **Browse All:** Click "See All Sequences"

   - Apply different filters
   - Click sequence to view details

3. **Login:**

   - Click Login in header
   - Use admin@example.com / Admin@123
   - See admin link appears

4. **Create Sequence (Admin):**

   - Click Admin link
   - Create a new 20-minute sequence
   - Add 5 asanas (240 seconds each)
   - Verify total duration calculates automatically

5. **Real-time Updates:**
   - Keep one browser window on home page
   - Create sequence in another window/tab
   - First window automatically updates

---

## 📦 Build for Production

### Backend

```bash
cd backend
npm run start
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

---

## 🔐 Security Checklist

- [ ] Change `JWT_SECRET` to random 32+ character string
- [ ] Set `NODE_ENV=production` in backend
- [ ] Use MongoDB Atlas with IP whitelisting
- [ ] Enable HTTPS in production
- [ ] Update CORS to specific domains only
- [ ] Add rate limiting for API
- [ ] Enable database backups
- [ ] Use environment secrets manager

---

## 📞 Getting Help

1. **Backend issues:** Check `backend/README.md`
2. **Frontend issues:** Check `frontend/README.md`
3. **API issues:** See `CURL_EXAMPLES.md`
4. **Database issues:** See MongoDB documentation

---

**Happy coding! 🧘‍♀️🧘‍♂️**
