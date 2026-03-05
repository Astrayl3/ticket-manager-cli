import { describe, it, expect, beforeEach } from 'vitest';
import { TicketService } from '../../src/domain/services/TicketService.js';
import {} from '../../src/domain/ports/outbound/ITicketRepository.js';
import { TicketStatus, TicketPriority } from '../../src/domain/entities/Ticket.js';
class MockTicketRepository {
    async findUnprocessed() {
        return [
            {
                id: 1,
                name: 'Mock Unprocessed Ticket',
                stage_id: [1, 'New'],
                create_date: '2026-03-05'
            }
        ];
    }
    async findAll() { return []; }
    async findById(id) { return null; }
    async save(ticket) { return; }
    async findByTag(tag) { return []; }
}
//Test
describe('TicketService', () => {
    let service;
    let repo;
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
//# sourceMappingURL=TicketService.test.js.map