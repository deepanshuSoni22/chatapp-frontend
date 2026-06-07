import {
    createContext,
    PropsWithChildren,
    useContext,
    useEffect,
    useMemo,
    useState
} from "react";
import { QueryClient } from "@tanstack/react-query";
import {
    clearStoredToken,
    fetchCurrentUser,
    getStoredToken,
    loginUser,
    persistToken,
    registerUser
} from "../../../shared/api/authApi";
import {
    LoginRequest,
    RegisterRequest,
    User
} from "../../../shared/types/auth";

type AuthContextValue = {
    currentUser: User | null;
    isAuthenticated: boolean;
    isBootstrapping: boolean;
    login: (
        payload: LoginRequest
    ) => Promise<void>;
    register: (
        payload: RegisterRequest
    ) => Promise<void>;
    logout: () => void;
};

const AuthContext =
    createContext<AuthContextValue | null>(
        null
    );

type AuthProviderProps = PropsWithChildren & {
    queryClient: QueryClient;
};

export function AuthProvider({
    children,
    queryClient
}: AuthProviderProps) {

    const [currentUser, setCurrentUser] =
        useState<User | null>(null);
    const [isBootstrapping, setIsBootstrapping] =
        useState(true);

    useEffect(() => {

        async function bootstrap() {

            const token =
                getStoredToken();

            if (!token) {
                setIsBootstrapping(false);
                return;
            }

            try {

                const user =
                    await fetchCurrentUser();

                setCurrentUser(user);

            } catch (error) {

                clearStoredToken();
                setCurrentUser(null);

            } finally {
                setIsBootstrapping(false);
            }
        }

        void bootstrap();
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            currentUser,
            isAuthenticated:
                Boolean(currentUser) &&
                Boolean(getStoredToken()),
            isBootstrapping,
            async login(payload) {

                const response =
                    await loginUser(payload);

                persistToken(response.token);

                const user =
                    await fetchCurrentUser();

                setCurrentUser(user);
            },
            async register(payload) {
                await registerUser(payload);
            },
            logout() {

                clearStoredToken();
                setCurrentUser(null);
                queryClient.clear();
            }
        }),
        [
            currentUser,
            isBootstrapping,
            queryClient
        ]
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    const context =
        useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
}
