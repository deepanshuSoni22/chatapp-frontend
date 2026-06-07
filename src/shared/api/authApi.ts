import {
    AUTH_API,
    TOKEN_STORAGE_KEY
} from "./config";
import {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    User
} from "../types/auth";
import { apiRequest } from "./client";

export async function loginUser(
    payload: LoginRequest
) {
    return await apiRequest<LoginResponse>(
        `${AUTH_API}/login`,
        {
            method: "POST",
            body: payload
        }
    );
}

export async function registerUser(
    payload: RegisterRequest
) {
    return await apiRequest(
        `${AUTH_API}/register`,
        {
            method: "POST",
            body: payload
        }
    );
}

export async function fetchCurrentUser() {

    const payload =
        await apiRequest<User | string>(
            `${AUTH_API}/me`
        );

    if (typeof payload === "string") {
        return {
            username: payload
        } satisfies User;
    }

    return payload;
}

export async function fetchUsers() {
    return await apiRequest<User[]>(
        `${AUTH_API}/users`
    );
}

export function persistToken(token: string) {
    localStorage.setItem(
        TOKEN_STORAGE_KEY,
        token
    );
}

export function clearStoredToken() {
    localStorage.removeItem(
        TOKEN_STORAGE_KEY
    );
}

export function getStoredToken() {
    return localStorage.getItem(
        TOKEN_STORAGE_KEY
    );
}
