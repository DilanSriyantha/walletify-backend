export interface CreateLogbookRecordRequest {
    type: "INCOME" | "EXPENSE";
    amount: number;
    description: string;
    category: string;
    date: string;
    logbookId: string;
}

export interface UpdateLogbookRecordRequest {
    id: string;
    type: "INCOME" | "EXPENSE";
    amount: number;
    description: string;
    category: string;
    date: string;
}