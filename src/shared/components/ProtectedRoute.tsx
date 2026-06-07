import {
    Navigate,
    useLocation
} from "react-router-dom";
import { PropsWithChildren } from "react";
import { useAuth } from "../../features/auth/context/AuthContext";
import { LoadingScreen } from "./LoadingScreen";

export function ProtectedRoute({
    children
}: PropsWithChildren) {

    const {
        isAuthenticated,
        isBootstrapping
    } = useAuth();
    const location =
        useLocation();

    if (isBootstrapping) {
        return <LoadingScreen />;
    }

    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                replace
                state={{
                    from: location
                }}
            />
        );
    }

    return <>{children}</>;
}
