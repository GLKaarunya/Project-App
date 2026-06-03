import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Routes>

      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/login" 
        element={!token ? <Login /> : <Navigate to="/" replace />} 
      />

      <Route 
        path="/register" 
        element={!token ? <Register /> : <Navigate to="/" replace />} 
      />

    </Routes>
  );
}

export default App;