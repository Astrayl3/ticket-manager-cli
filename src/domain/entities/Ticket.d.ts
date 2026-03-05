export declare enum TicketStatus {
    NEW = "New",
    IN_PROGRESS = "In Progress",
    SOLVED = "Solved",
    CANCELLED = "Cancelled"
}
export declare enum TicketPriority {
    LOW = "LOW",
    MEDIUM = "MEDIUM",
    HIGH = "HIGH"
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
//# sourceMappingURL=Ticket.d.ts.map