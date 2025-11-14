# Ekam Everyday - Frontend

A modern React + Tailwind CSS frontend for the Ekam Everyday Yoga App with JWT authentication and real-time socket support.

## Prerequisites

- **Node.js** v14+ (https://nodejs.org/)
- **npm** (comes with Node.js)
- Backend API running on `http://localhost:5000` (see backend README)

## Installation

1. **Navigate to frontend folder:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create `.env` file** (optional, defaults to localhost):
   ```bash
   VITE_API_URL=http://localhost:5000/api
   ```

## Running the Frontend

### Development Mode:

```bash
npm run dev
```

App will open at `http://localhost:5173`

### Build for Production:

```bash
npm run build
npm run preview
```

## Features

✅ Modern React with functional components  
✅ React Router for page navigation  
✅ Tailwind CSS for styling  
✅ JWT authentication with context API  
✅ Role-based access control (User/Admin)  
✅ Axios with automatic token attachment  
✅ Real-time sequence filtering  
✅ Admin panel to create sequences  
✅ Responsive design (mobile-friendly)

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation bar
│   │   ├── FilterBar.jsx       # Sequence filters
│   │   ├── SequenceCard.jsx    # Sequence preview card
│   │   └── AsanaList.jsx       # Asana display component
│   ├── pages/
│   │   ├── Home.jsx            # Home page with featured sequences
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── SequenceList.jsx    # Browse all sequences
│   │   ├── SequencePlay.jsx    # View sequence details
│   │   └── AdminAddSequence.jsx # Create new sequence (admin only)
│   ├── context/
│   │   ├── AuthContext.jsx     # Auth state management
│   │   └── ProtectedRoute.jsx  # Route protection
│   ├── api/
│   │   └── axios.js            # Axios instance with interceptors
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Pages Overview

### Home (`/`)

- Featured yoga sequences
- Filter by duration (20, 30, 40 minutes) and intensity
- Quick links to browse all sequences
- Demo credentials display

### Sequence List (`/sequences`)

- Browse all available sequences
- Advanced filtering by duration and intensity
- Responsive grid layout

### Sequence Play (`/sequence/:id`)

- Detailed view of a single sequence
- List of all asanas with descriptions
- Duration breakdown
- Creator information

### Admin Add Sequence (`/admin/add-sequence`)

- Admin-only page to create new sequences
- Real-time duration calculation
- Add/remove multiple asanas dynamically
- Form validation

### Login (`/login`)

- User authentication
- Demo credentials display
- Link to registration

### Register (`/register`)

- New user account creation
- Password validation
- Automatic login after registration

## Authentication Flow

1. User logs in or registers
2. JWT token saved to localStorage
3. Token automatically attached to all API requests via axios interceptor
4. User info stored in React Context (AuthContext)
5. Routes protected based on user role
6. Logout clears token and context

## Key Components

### AuthContext

- Manages user state globally
- Provides `useAuth()` hook for components
- Auto-restores user session from localStorage

### ProtectedRoute

- Wraps routes that require authentication
- Redirects to login if not authenticated
- Admin routes check for admin role

### FilterBar

- Reusable filter component
- Supports duration buttons and intensity dropdown
- Callback props for parent component control

### SequenceCard

- Displays sequence preview
- Shows name, intensity, duration, creator
- Clickable to view full details

### AsanaList

- Lists all asanas in a sequence
- Shows duration and description for each
- Loads yoga pose images from Unsplash

## API Integration

### Axios Instance (`src/api/axios.js`)

```javascript
import axiosInstance from "../api/axios";

// Automatically includes JWT token in requests
const response = await axiosInstance.get("/sequences");
```

### Token Handling

- Stored in `localStorage` as `authToken`
- User data stored as `user` JSON
- Interceptors handle 401 responses (redirect to login)

## Styling with Tailwind

Custom utility classes defined in `src/index.css`:

- `.btn-primary` - Primary action button
- `.btn-secondary` - Secondary action button
- `.btn-outline` - Outline button
- `.card` - Card container with hover effects
- `.input` - Form input styling

## Environment Variables

### Development (local backend)

```
VITE_API_URL=http://localhost:5000/api
```

### Production (deployed backend)

```
VITE_API_URL=https://api.yourdomain.com/api
```

## Common Issues

**Issue:** "Cannot GET /api/sequences"

- **Solution:** Ensure backend is running on port 5000

**Issue:** "CORS error"

- **Solution:** Backend CORS settings must include frontend URL (check backend .env)

**Issue:** "Unauthorized" 401 error

- **Solution:** Token expired or invalid. Try logging in again.

**Issue:** Images not loading

- **Solution:** Unsplash requires internet connection. Images are optional.

## Development Tips

### Debug API Calls

```javascript
// In any component
import axiosInstance from "../api/axios";

// Add response logging
axiosInstance.interceptors.response.use((response) => {
  console.log("API Response:", response);
  return response;
});
```

### Check Authentication State

```javascript
import { useAuth } from "../context/AuthContext";

export default function MyComponent() {
  const { user, isAdmin, logout } = useAuth();
  console.log("Current user:", user);
  console.log("Is admin?", isAdmin);
}
```

## Production Considerations

- **Build Optimization:** Run `npm run build` for production-optimized bundle
- **API Security:** Use HTTPS for all API calls in production
- **CORS:** Configure backend CORS to match production domain
- **Environment Variables:** Use `.env.production` for prod settings
- **Error Handling:** Implement better error boundaries
- **Loading States:** Add proper loading indicators for all async operations
- **Caching:** Implement data caching for better performance
- **Analytics:** Add analytics tracking (Google Analytics, Mixpanel)

## Support

For issues or questions, refer to the main README.md in the project root.
