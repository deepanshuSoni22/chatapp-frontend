import { TOKEN_STORAGE_KEY } from "./config";

export class ApiError extends Error {

    readonly status: number;

    constructor(
        message: string,
        status: number
    ) {
        super(message);
        this.status = status;
    }
}

type RequestOptions = {
    method?: string;
    body?: unknown;
    token?: string | null;
};

function getStoredToken() {
    return localStorage.getItem(
        TOKEN_STORAGE_KEY
    );
}

function buildHeaders(token?: string | null) {

    const headers = new Headers();
    headers.set(
        "Content-Type",
        "application/json"
    );

    const resolvedToken =
        token ?? getStoredToken();

    if (resolvedToken) {
        headers.set(
            "Authorization",
            `Bearer ${resolvedToken}`
        );
    }

    return headers;
}

async function parseResponse<T>(
    response: Response
): Promise<T> {

    const contentType =
        response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
        return await response.json() as T;
    }

    return await response.text() as T;
}

export async function apiRequest<T>(
    url: string,
    options: RequestOptions = {}
): Promise<T> {

    const response = await fetch(
        url,
        {
            method: options.method ?? "GET",
            headers: buildHeaders(options.token),
            body: options.body === undefined
                ? undefined
                : JSON.stringify(options.body)
        }
    );

    if (!response.ok) {

        const errorText =
            await response.text();

        throw new ApiError(
            errorText || "Request failed",
            response.status
        );
    }

    return await parseResponse<T>(response);
}
