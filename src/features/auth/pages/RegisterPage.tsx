import { FormEvent, useEffect, useState } from "react";
import {
    Link,
    useNavigate
} from "react-router-dom";
import { AuthLayout } from "../components/AuthLayout";
import { useAuth } from "../context/AuthContext";
import { ApiError } from "../../../shared/api/client";
import { LoadingScreen } from "../../../shared/components/LoadingScreen";
import { useMinimumVisible } from "../../../shared/hooks/useMinimumVisible";

export function RegisterPage() {

    const navigate =
        useNavigate();
    const {
        register,
        isBootstrapping
    } = useAuth();
    const [username, setUsername] =
        useState("");
    const [password, setPassword] =
        useState("");
    const [error, setError] =
        useState<string | null>(null);
    const [success, setSuccess] =
        useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] =
        useState(false);
    const shouldShowLoading =
        useMinimumVisible(
            isBootstrapping,
            700
        );

    useEffect(() => {
        setError(null);
        setSuccess(null);
    }, [username, password]);

    if (shouldShowLoading) {
        return (
            <LoadingScreen
                label="Preparing registration..."
            />
        );
    }

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>
    ) {

        event.preventDefault();
        setIsSubmitting(true);
        setError(null);
        setSuccess(null);

        try {

            await register({
                username,
                password
            });

            setSuccess(
                "Registration successful. Redirecting to login..."
            );

            window.setTimeout(() => {
                navigate("/login", {
                    replace: true
                });
            }, 800);

        } catch (submissionError) {

            if (submissionError instanceof ApiError) {
                setError(
                    submissionError.message ||
                    "Registration failed"
                );
            } else {
                setError("Registration failed");
            }

        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Register to start chatting."
        >
            {error ? (
                <div className="alert alert-danger">
                    {error}
                </div>
            ) : null}
            {success ? (
                <div className="alert alert-success">
                    {success}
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
                        ? "Creating account..."
                        : "Register"}
                </button>
            </form>

            <p className="mt-4 mb-0 text-center">
                Already have an account?{" "}
                <Link to="/login">
                    Login
                </Link>
            </p>
        </AuthLayout>
    );
}
