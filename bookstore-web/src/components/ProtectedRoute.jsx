import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ user, allowedRoles }) {
    if (!user) {
        return <Navigate to="/auth/login" replace />;
    }

    // roleId 1 = пользователь, roleId 2 = администратор
    const roleId = Number(user.role?.id);

    if (allowedRoles && !allowedRoles.includes(roleId)) {
        return <Navigate to="/403" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
