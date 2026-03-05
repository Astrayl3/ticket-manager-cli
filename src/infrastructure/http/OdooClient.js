import axios from "axios";
export const odooClient = axios.create({
    baseURL: process.env.ODOO_URL,
    headers: { 'Content-Type': 'application/json' }
});
export const callOdoo = async (service, method, args) => {
    const response = await odooClient.post('/jsonrpc', {
        jsonrpc: "2.0",
        method: "call",
        params: {
            service,
            method,
            args
        }
    });
    return response.data.result;
};
//# sourceMappingURL=OdooClient.js.map