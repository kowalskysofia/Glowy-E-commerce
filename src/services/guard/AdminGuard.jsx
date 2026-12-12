
import useUser from "../../context/useUser";
import { Navigate, Outlet  } from "react-router";

function AdminGuard() {
    const { isAdmin } = useUser();

    if (!isAdmin) {
        return <Navigate to="/" />;
    }

    return <Outlet />;
}

export default AdminGuard;
