import { type Ticket, TicketStatus, TicketPriority } from "../entities/Ticket.js";
import { type ITicketRepository } from "../ports/outbound/ITicketRepository.js";
export declare class TicketService {
    private ticketRepository;
    constructor(ticketRepository: ITicketRepository);
    createTicket(title: string, description: string, priority: TicketPriority, tags: string[]): Promise<Ticket>;
    getAllTickets(): Promise<Ticket[]>;
    getTicketById(id: number | string): Promise<Ticket | null>;
    updateTicketStatus(id: string, newStatus: TicketStatus): Promise<Ticket>;
    getTicketsByTag(tag: string): Promise<Ticket[]>;
    getUnprocessedTickets(): Promise<Ticket[]>;
    createOdooTicket(title: string, description: string, priority: string): Promise<void>;
}
//# sourceMappingURL=TicketService.d.ts.map