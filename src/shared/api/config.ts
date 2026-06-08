const PROD_ORIGIN = "https://chatapp-backend-wywm.onrender.com";

const isLocal = typeof window !== "undefined" && (
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname === "::1"
);

export const API_BASE = isLocal
    ? "http://localhost:8080/api/v1"
    : `${PROD_ORIGIN}/api/v1`;

export const AUTH_API = `${API_BASE}/auth`;

export const MESSAGE_API = `${API_BASE}/message`;

// SockJS expects an http(s) origin URL (it will pick the correct transport).
export const WS_URL = isLocal
    ? "http://localhost:8080/ws"
    : `${PROD_ORIGIN}/ws`;

export const TOKEN_STORAGE_KEY = "token";
