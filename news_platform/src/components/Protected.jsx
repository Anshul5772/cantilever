import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Protected({ children }) {
    const { user, authLoading } = useAuth();
    if (authLoading) return null; // or spinner
    return user ? children : <Navigate to="/login" replace />;
}
