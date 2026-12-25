# Ticket Manager CLI (Odoo ERP)

CLI tool written in TypeScript to authenticate and manage tickets on an Odoo server via JSON-RPC.

---

## 1. Cấu hình môi trường (Environment Setup)

Để ứng dụng có thể kết nối với server Odoo, cần tạo một file định danh môi trường `.env` tại thư mục gốc của dự án. Các bước thực hiện:

1. Tạo file mang tên `.env`.
2. Sao chép và điền các thông tin sau:

```env
# URL của server Odoo
ODOO_URL=[https://your-instance.odoo.com](https://your-instance.odoo.com)

# Tên Database của Odoo
ODOO_DB=your-database-name

# Thông tin xác thực
ODOO_USERNAME=your-email@example.com
ODOO_PASSWORD=your-api-key-or-password
```

## 2. Authentication
Dự án sử dụng cơ chế xác thực Session-based thông qua phương thức authenticate của Odoo JSON-RPC.
- Tiến trình: Khi thực hiện bất kỳ lệnh nào, ứng dụng sẽ gửi ODOO_USERNAME và ODOO_PASSWORD đến endpoint /jsonrpc.
- UID: Nếu thông tin đúng, server trả về một mã định danh người dùng (uid).
- Kết nối: uid này sẽ được sử dụng làm "chìa khóa" cho tất cả các truy vấn dữ liệu (read, search_read, create) sau đó.

## 3. Installation
```
# 1. Cài đặt các thư viện cần thiết
npm install
# 2. Biên dịch mã nguồn TypeScript sang JavaScript
npm run build
# 3. Chạy thử nghiệm để kiểm tra kết nối
node dist/main.js ticket-list
```
Nếu cấu hình đúng khi chạy lệnh ticket-list console sẽ hiện:
- Kết nối vào uid:[UID của bạn vd: 1]
- Ticket list hiện có trên Odoo
