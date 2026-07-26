import { FormEvent, useEffect, useState } from "react";
import {
    Link,
    Navigate,
    useLocation,
    useNavigate
} from "react-router-dom";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../../../shared/api/client";
import { LoadingScreen } from "../../../shared/components/LoadingScreen";
import { useMinimumVisible } from "../../../shared/hooks/useMinimumVisible";

export function LoginPage() {

    const navigate =
        useNavigate();
    const location =
        useLocation();
    const {
        login,
        isAuthenticated,
        isBootstrapping
    } = useAuth();
    const shouldShowLoading =
        useMinimumVisible(
            isBootstrapping,
            700
        );
    const [username, setUsername] =
        useState("");
    const [password, setPassword] =
        useState("");
    const [error, setError] =
        useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] =
        useState(false);

    useEffect(() => {
        setError(null);
    }, [username, password]);

    if (shouldShowLoading) {
        return (
            <LoadingScreen
                label="Checking your session..."
            />
        );
    }

    if (isAuthenticated) {

        const nextPath =
            (
                location.state as {
                    from?: { pathname?: string };
                } | null
            )?.from?.pathname || "/chat";

        return (
            <Navigate
                to={nextPath}
                replace
            />
        );
    }

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {

            await login({
                username,
                password
            });

            navigate("/chat", {
                replace: true
            });

        } catch (submissionError) {

            if (submissionError instanceof ApiError) {
                setError(
                    submissionError.message ||
                    "Login failed"
                );
            } else {
                setError("Login failed");
            }

        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            title="Login"
            subtitle="Sign in to continue chatting."
        >
            {error ? (
                <div className="alert alert-danger">
                    {error}
                </div>
            ) : null}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label
                        className="form-label"
                        htmlFor="username"
                    >
                        Username
                    </label>
                    <input
                        id="username"
                        className="form-control"
                        value={username}
                        onChange={(event) =>
                            setUsername(
                                event.target.value
                            )
                        }
                        required
                    />
                </div>

                <div className="mb-3">
                    <label
                        className="form-label"
                        htmlFor="password"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(event) =>
                            setPassword(
                                event.target.value
                            )
                        }
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={isSubmitting}
                >
                    {isSubmitting
                        ? "Logging in..."
                        : "Login"}
                </button>
            </form>

            <p className="mt-4 mb-0 text-center">
                Need an account?{" "}
                <Link to="/register">
                    Register
                </Link>
            </p>
        </AuthLayout>
    );
}
