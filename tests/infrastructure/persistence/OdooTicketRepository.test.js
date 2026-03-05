import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { odooClient } from '../../../src/infrastructure/http/OdooClient.js';
import { OdooTicketRepository } from '../../../src/infrastructure/persistence/OdooTicketRepository.js';
describe('OdooTicketRepository Integration Test', () => {
    let mock;
    let repository;
    beforeEach(() => {
        mock = new MockAdapter(odooClient);
        repository = new OdooTicketRepository();
    });
    afterEach(() => {
        mock.reset();
    });
    it('nên lấy danh sách tickets thành công từ Odoo', async () => {
        mock.onPost('/jsonrpc').replyOnce(200, { result: 2 });
        const mockTickets = [
            { id: 5, name: 'Lỗi server', stage_id: [1, 'New'], create_date: '2026-03-05' }
        ];
        mock.onPost('/jsonrpc').replyOnce(200, { result: mockTickets });
        const result = await repository.findAll();
        expect(result).toHaveLength(1);
        expect(result[0].name).toBe('Lỗi server');
        expect(mock.history.post.length).toBe(2);
    });
    it('nên xử lý lỗi khi ID không tồn tại (findById)', async () => {
        mock.onPost('/jsonrpc').replyOnce(200, { result: 2 });
        mock.onPost('/jsonrpc').replyOnce(200, { result: [] });
        const result = await repository.findById(999);
        expect(result).toBeNull();
    });
});
//# sourceMappingURL=OdooTicketRepository.test.js.map