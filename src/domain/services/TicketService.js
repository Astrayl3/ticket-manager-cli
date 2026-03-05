import { TicketStatus, TicketPriority } from "../entities/Ticket.js";
import {} from "../ports/outbound/ITicketRepository.js";
export class TicketService {
    ticketRepository;
    constructor(ticketRepository) {
        this.ticketRepository = ticketRepository;
    }
    async createTicket(title, description, priority, tags) {
        const newTicket = {
            id: Math.random().toString(36).substr(2, 9), // Simple ID
            title,
            description,
            status: TicketStatus.NEW,
            priority,
            tags,
            createdAt: new Date()
        };
        await this.ticketRepository.save(newTicket);
        return newTicket;
    }
    async getAllTickets() {
        return await this.ticketRepository.findAll();
    }
    async getTicketById(id) {
        return await this.ticketRepository.findById(id);
    }
    async updateTicketStatus(id, newStatus) {
        const ticket = await this.ticketRepository.findById(id);
        if (!ticket)
            throw new Error("Cannot found ticket with id:" + id);
        ticket.status = newStatus;
        await this.ticketRepository.save(ticket);
        return ticket;
    }
    async getTicketsByTag(tag) {
        return await this.ticketRepository.findByTag(tag);
    }
    async getUnprocessedTickets() {
        const rawTickets = await this.ticketRepository.findUnprocessed();
        return rawTickets.map(t => ({
            id: t.id,
            title: t.name,
            status: Array.isArray(t.stage_id) ? t.stage_id[1] : 'Unknown',
            createdAt: t.create_date,
            tags: Array.isArray(t.tag_ids) ? t.tag_ids : [],
            description: t.description || '',
            priority: t.priority || 'Normal'
        }));
    }
    async createOdooTicket(title, description, priority) {
        await this.ticketRepository.save({
            id: '',
            title,
            description,
            status: TicketStatus.NEW,
            priority: priority,
            tags: [],
            createdAt: new Date()
        });
    }
}
//# sourceMappingURL=TicketService.js.map