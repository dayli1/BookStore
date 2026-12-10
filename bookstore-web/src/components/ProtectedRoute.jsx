import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ user, allowedRoles }) {
    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    const roleId = Number(user.role?.id);

    if (allowedRoles && !allowedRoles.includes(roleId)) {
        return <Navigate to="/403" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
