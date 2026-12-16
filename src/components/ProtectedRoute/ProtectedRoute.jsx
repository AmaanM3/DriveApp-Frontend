import { Navigate } from "react-router";

function ProtectedRoute({ children, role }) {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (!token || userRole !== role) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;