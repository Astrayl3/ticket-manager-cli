export declare class OdooTicketRepository {
    private db;
    private username;
    private password;
    authenticate(): Promise<number>;
    findAll(): Promise<any[]>;
    save(ticket: any): Promise<void>;
    findById(id: number): Promise<any | null>;
    findByTag(tagName: string): Promise<any[]>;
    findUnprocessed(): Promise<any[]>;
}
//# sourceMappingURL=OdooTicketRepository.d.ts.map