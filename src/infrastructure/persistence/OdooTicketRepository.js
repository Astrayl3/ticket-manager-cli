import { json } from 'node:stream/consumers';
import { odooClient } from '../http/OdooClient.js';
export class OdooTicketRepository {
    db = process.env.ODOO_DB;
    username = process.env.ODOO_USERNAME;
    password = process.env.ODOO_PASSWORD;
    async authenticate() {
        try {
            const response = await odooClient.post('/jsonrpc', {
                jsonrpc: "2.0",
                method: "call",
                params: {
                    service: "common",
                    method: "authenticate",
                    args: [this.db, this.username, this.password, {}]
                }
            });
            const uid = response.data.result;
            if (!uid) {
                throw new Error("Auth failed.");
            }
            console.log(`Connected! UID: ${uid}`);
            return uid;
        }
        catch (error) {
            console.error("Cannot connect:", error);
            throw error;
        }
    }
    async findAll() {
        const uid = await this.authenticate();
        const response = await odooClient.post('/jsonrpc', {
            jsonrpc: "2.0",
            method: "call",
            params: {
                service: "object",
                method: "execute_kw",
                args: [
                    this.db, uid, this.password,
                    "helpdesk.ticket", "search_read",
                    [[]],
                    {
                        fields: ['id', 'name', 'stage_id', 'description', 'priority', 'create_date', 'tag_ids'],
                        limit: 10
                    }
                ]
            }
        });
        return response.data.result;
    }
    async save(ticket) {
        const uid = await this.authenticate();
        await odooClient.post('/jsonrpc', {
            jsonrpc: "2.0",
            method: "call",
            params: {
                service: "object",
                method: "execute_kw",
                args: [
                    this.db, uid, this.password,
                    "helpdesk.ticket", "create",
                    [{
                            name: ticket.title,
                            description: ticket.description,
                        }]
                ]
            }
        });
    }
    async findById(id) {
        const uid = await this.authenticate();
        const response = await odooClient.post('/jsonrpc', {
            jsonrpc: "2.0",
            method: "call",
            params: {
                service: "object",
                method: "execute_kw",
                args: [
                    this.db, uid, this.password,
                    "helpdesk.ticket", "read", [[id]],
                    { fields: ['name', 'description', 'stage_id', 'create_date', 'priority', 'tag_ids'] }
                ]
            }
        });
        return response.data.result?.[0] || null;
    }
    async findByTag(tagName) {
        const uid = await this.authenticate();
        const response = await odooClient.post('/jsonrpc', {
            jsonrpc: "2.0",
            method: "call",
            params: {
                service: "object",
                method: "execute_kw",
                args: [
                    this.db, uid, this.password,
                    "helpdesk.ticket", "search_read",
                    [[['tag_ids.name', 'ilike', tagName]]],
                    { fields: ['id', 'name', 'description', 'stage_id', 'priority', 'create_date', 'tag_ids'] }
                ]
            }
        });
        return response.data.result || [];
    }
    async findUnprocessed() {
        const uid = await this.authenticate();
        const response = await odooClient.post('/jsonrpc', {
            jsonrpc: "2.0",
            method: "call",
            params: {
                service: "object",
                method: "execute_kw",
                args: [
                    this.db,
                    uid,
                    this.password,
                    "helpdesk.ticket", "search_read",
                    [[['stage_id', '=', 'New']]],
                    { fields: ['id', 'name', 'description', 'stage_id', 'priority', 'create_date'],
                        limit: 10
                    }
                ]
            }
        });
        return response.data.result || [];
    }
}
//# sourceMappingURL=OdooTicketRepository.js.map