import 'dotenv/config';
import { Command } from 'commander';
import { TicketService } from "./domain/services/TicketService.js";
import { JsonTicketRepository } from "./infrastructure/persistence/JsonTicketRepository.js";
import { TicketPriority } from "./domain/entities/Ticket.js";
import { OdooTicketRepository } from './infrastructure/persistence/OdooTicketRepository.js';
import console from 'node:console';

export const ticketService = new TicketService(new JsonTicketRepository());
export const program = new Command();
const repo = new OdooTicketRepository();
const service = new TicketService(repo);


program
    .name("ticket-manager")
    .description("tickets manager using Hexagonal")
    .version("1.0.0");
//LIST
program
    .command("list") 
    .description("list all tickets")
    .action(async() => {
        const tickets = await ticketService.getAllTickets();
        console.table(tickets);
    });
//CREATE
program
    .command("create")
    .description("create a new ticket")
    .requiredOption("-t, --title <string>", "Ticket title")
    .option("-d, --desc <string>", "Description", " ")
    .option("-p, --priority <string>", "Priority (LOW, MEDIUM, HIGH)", "LOW")
    .option('--tags <string>', 'Tags list', '')
    .action(async(options) => {
        const tagList = options.tags ? options.tags.split(',').map((s: string) => s.trim()) : [];

        const ticket = await ticketService.createTicket(
            options.title,
            options.desc,
            options.priority as TicketPriority,
            tagList
        );
        console.log("Ticket ID created:", ticket.id);
    });
//SHOW
program
    .command("show <id>")
    .description("show ticket details")
    .action(async(id) => {
        const ticket = await ticketService.getTicketById(id);
        if (ticket) {
            console.log(ticket);
        } else {
            console.log("ticket not found");
        }
    });
//UPDATE
program
    .command("update <id>")
    .description("update ticket status")
    .requiredOption("-s, --status <string>", "new status (OPEN, IN_PROGRESS, DONE)")
    .action(async(id, options)  => {
        try{
            const updated = await ticketService.updateTicketStatus(id, options.status.toUpperCase() as any);
            console.log("Updated ticket:", updated.status);
        } catch (error:  any){
            console.error("Error:", error.message);
        }
    })
//FILTER
program
    .command("filter")
    .description("filter tickets by tag")
    .requiredOption("--tag <string>", "Tag to filter by")
    .action(async (options) => {
        const tickets = await ticketService.getTicketsByTag(options.tag);
        console.table(tickets);
    });
//ODOO LIST
program
    .command("ticket-list")
    .description("list all tickets in Odoo")
    .action(async() => {
        const tickets = await service.getAllTickets();
        console.table(tickets);
    });
//ODOO UNPROCESS
program
    .command("ticket-unprocess")
    .description("list unprocessed tickets in Odoo")
    .action(async() => {
        const tickets = await service.getUnprocessedTickets();
        console.table(tickets);
    });
//ODOO SHOW
program
    .command("ticket-show <id>")
    .description("show ticket details in Odoo")
    .action(async(id) => {
        const ticketId = parseInt(id, 10);
        if (isNaN(ticketId)) {
            console.error("Id must be a number");
            return;
        }
        const ticket = await service.getTicketById(ticketId);
        if (ticket) {
            console.log(ticket);
        } else {
            console.log("ticket not found");
        }
    });
//ODOO NEW
program
    .command("ticket-new")
    .description("create a new ticket in Odoo")
    .requiredOption("-t, --title <string>", "Ticket title")
    .requiredOption("-p, --priority <string>", "Priority (0, 1, 2, 3)", "0")
    .option("-d, --desc <string>", "Description", " ")
    .action(async(options) => {
        await service.createOdooTicket(options.title, options.desc, options.priority);
        console.log("Ticket created in Odoo");
    });
program.parse();
    
