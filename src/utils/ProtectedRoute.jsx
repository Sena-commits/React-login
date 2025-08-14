import { Navigate } from "react-router-dom";

// Vérifie si un email est stocké en localStorage => "connecté"
export default function ProtectedRoute({ children }) {
  const email = localStorage.getItem("authEmail");
  if (!email) return <Navigate to="/login" replace />;
  return children;
}
