import { describe, it, expect, beforeEach } from 'vitest';
import { TicketService } from '../../src/domain/services/TicketService.js';
import { type ITicketRepository } from '../../src/domain/ports/outbound/ITicketRepository.js';
import { type Ticket, TicketStatus, TicketPriority } from '../../src/domain/entities/Ticket.js';

class MockTicketRepository implements ITicketRepository {
    async findUnprocessed(): Promise<any[]> {
        return [
            { 
                id: 1, 
                name: 'Mock Unprocessed Ticket', 
                stage_id: [1, 'New'], 
                create_date: '2026-03-05' 
            }
        ];
    }
    async findAll(): Promise<any[]> { return []; }
    async findById(id: number): Promise<any | null> { return null; }
    async save(ticket: any): Promise<void> { return; }
    async findByTag(tag: string): Promise<any[]> { return []; }
}
//Test
describe('TicketService', () => {
    let service: TicketService;
    let repo: MockTicketRepository;

    beforeEach(() => {
        repo = new MockTicketRepository();
        service = new TicketService(repo);
    });

    it('ticket created successfully', async () => {
        const ticket = await service.createTicket('Test', 'Desc', TicketPriority.HIGH, []);
        
        expect(ticket.title).toBe('Test');
        expect(ticket.status).toBe(TicketStatus.NEW);
        
        const all = await service.getAllTickets();
        expect(all.length).toBe(1);
    });
});