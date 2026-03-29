export interface SignInRequest {
    email: string;
    password: string;
}

export interface SignUpRequest {
    name: string;
    email: string;
    password: string;
}

export interface AuthResponse {
    name: string;
    email: string;
    access_token: string;
}