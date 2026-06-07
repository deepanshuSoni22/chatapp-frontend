export type User = {
    id?: number;
    username: string;
};

export type LoginRequest = {
    username: string;
    password: string;
};

export type RegisterRequest = LoginRequest;

export type LoginResponse = {
    token: string;
};
