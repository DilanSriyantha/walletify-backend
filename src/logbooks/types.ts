export interface CreateLogbookRequest {
    name: string;
    description: string;
    color: string;
    userEmail: string;
}

export interface UpdateLogbookRequest {
    id: string;
    name: string;
    description: string;
    color: string;
}