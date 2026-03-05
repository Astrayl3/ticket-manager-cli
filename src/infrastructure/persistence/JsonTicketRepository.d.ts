import { type ITicketRepository } from '../../domain/ports/outbound/ITicketRepository.js';
import { type Ticket } from '../../domain/entities/Ticket.js';
export declare class JsonTicketRepository implements ITicketRepository {
    private readonly filePath;
    save(ticket: Ticket): Promise<void>;
    findAll(): Promise<Ticket[]>;
    findById(id: string): Promise<Ticket | null>;
    findByTag(tag: string): Promise<Ticket[]>;
    findUnprocessed(): Promise<Ticket[]>;
}
//# sourceMappingURL=JsonTicketRepository.d.ts.map