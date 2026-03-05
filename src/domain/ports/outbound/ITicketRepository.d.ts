import { type Ticket } from "../../entities/Ticket.js";
export interface ITicketRepository {
    save(ticket: Ticket): Promise<void>;
    findAll(): Promise<Ticket[]>;
    findById(id: number | string): Promise<Ticket | null>;
    findByTag(tag: string): Promise<Ticket[]>;
    findUnprocessed(): Promise<any[]>;
}
//# sourceMappingURL=ITicketRepository.d.ts.map