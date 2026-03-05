export enum TicketStatus {
    NEW = 'New',
    IN_PROGRESS = 'In Progress',
    SOLVED = 'Solved',
    CANCELLED = 'Cancelled'
}

export enum TicketPriority {
    LOW = 'LOW',
    MEDIUM = 'MEDIUM',
    HIGH = 'HIGH'
}

export interface Ticket {
    id: string;
    title: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    tags: string[];
    createdAt: Date;
}