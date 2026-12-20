import { useContext } from "react";
import { Navigate } from "react-router";
import { AuthContext } from "../../context/AuthContext";

function ProtectedRoute({ children, role }) {
    const { token, role: userRole } = useContext(AuthContext);

    if (!token || userRole !== role) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;