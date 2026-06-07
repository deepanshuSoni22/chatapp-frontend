import {
    Navigate,
    Route,
    Routes
} from "react-router-dom";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { RegisterPage } from "../features/auth/pages/RegisterPage";
import { ProtectedRoute } from "../shared/components/ProtectedRoute";
import { ChatPage } from "../features/chat/pages/ChatPage";

export function AppRouter() {
    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to="/chat"
                        replace
                    />
                }
            />
            <Route
                path="/login"
                element={<LoginPage />}
            />
            <Route
                path="/register"
                element={<RegisterPage />}
            />
            <Route
                path="/chat"
                element={
                    <ProtectedRoute>
                        <ChatPage />
                    </ProtectedRoute>
                }
            />
        </Routes>
    );
}
