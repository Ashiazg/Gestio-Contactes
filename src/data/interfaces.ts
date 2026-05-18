export type HistoryType = 'call' | 'message'
export type HistoryDirection = 'received' | 'sent'

export interface ContactHistory {
    id: number;
    type: HistoryType;
    date: string;
    direction: HistoryDirection;
    description: string;
}

export interface Contact {
    id?: number;
    name: string;
    surname: string;
    phone: string;
    email: string;
    groups: number[];
    favorite: boolean;
    createdAt: string;
    callHistory: ContactHistory[];
}

export interface Group {
    id?: number;
    name: string;
    color: string;
}