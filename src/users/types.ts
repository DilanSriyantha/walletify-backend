export interface CreateUserRequest {
    name: string;
    email: string;
    password: string;
}

export interface ModifyUserRequest {
    email: string;
    name: string;
}