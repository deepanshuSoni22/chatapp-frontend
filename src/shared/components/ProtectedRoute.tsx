import {
    Navigate,
    useLocation
} from "react-router-dom";
import { PropsWithChildren } from "react";
import { useAuth } from "../../features/auth/context/AuthContext";
import { LoadingScreen } from "./LoadingScreen";
import { useMinimumVisible } from "../hooks/useMinimumVisible";

export function ProtectedRoute({
    children
}: PropsWithChildren) {

    const {
        isAuthenticated,
        isBootstrapping
    } = useAuth();
    const location =
        useLocation();
    const shouldShowLoading =
        useMinimumVisible(
            isBootstrapping,
            700
        );

    if (shouldShowLoading) {
        return (
            <LoadingScreen
                label="Opening your chat..."
            />
        );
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
