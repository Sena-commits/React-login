import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import ProtectedRoute from "./utils/ProtectedRoute.jsx";
import "./index.css";

const router = createBrowserRouter([
  // Page par défaut = Login
  { path: "/", element: <Login /> },
  { path: "/login", element: <Login /> },

  // Home protégée (nécessite d'être "connecté")
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    ),
  },

  // Fallback: toute route inconnue -> Login
  { path: "*", element: <Login /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
