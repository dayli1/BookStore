import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ user, allowedRoles }) {
    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    const userRole = user.role?.name?.toLowerCase(); // админ или юзер

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        return <Navigate to="/catalog" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;