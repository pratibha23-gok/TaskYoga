import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { AdminRoute, ProtectedRoute } from "./context/ProtectedRoute";
import Header from "./components/Header";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SequenceList from "./pages/SequenceList";
import SequencePlay from "./pages/SequencePlay";
import AdminAddSequence from "./pages/AdminAddSequence";

function AppContent() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-gray-500 text-lg">Loading app...</div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sequences" element={<SequenceList />} />
        <Route path="/sequence/:id" element={<SequencePlay />} />

        {/* Admin Routes */}
        <Route
          path="/admin/add-sequence"
          element={
            <AdminRoute>
              <AdminAddSequence />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/sequences/:id/edit"
          element={
            <AdminRoute>
              <AdminAddSequence />
            </AdminRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
