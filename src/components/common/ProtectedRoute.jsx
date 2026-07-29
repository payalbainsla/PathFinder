import { useUser } from "../../context/UserContext";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children}) {
    const { user } = useUser();

    if(!user.isLoggedIn) {
        return <Navigate to="/signin " />;


    }

    return children;
}

export default ProtectedRoute;