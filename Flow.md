# Luồng dữ liệu

  Dự án tuân thủ mô hình kiến trúc Hexagonal Architecture

### 1. Tương tác giữa CLI và Odoo API
- Mọi lệnh CLI đều đi qua một chuỗi các lớp để đảm bảo logic nghiệp vụ được tách biệt hoàn toàn khỏi chi tiết kỹ thuật của Odoo.
- Quy trình tổng quát:
    - User nhập lệnh (vd: ticket-show 1).
    - CLI adapter (main.ts) sẽ nhận tham số và chuyển ID sang number.
    - Domain service (TicketService) sẽ nhận yêu cầu vào gọi vào port ITicketRepository.
    - Odoo adapter (OdooTicketRepository) sẽ chuyển đổi yêu cầu thành gói JSON-RPC sau đó sẽ gọi authenticate() để lấy uid trước khi truy vấn dữ liệu.

### 2. Data Flow
CLI parse input chuyển id từ string sang number --> Service gọi repo để chuyển id xuống port --> Adapter check auth rồi lấy uid --> Adapter call JSON-RPC với phương thức read và args:[id] --> Adapter mapping để chuyển stage_id: [1, “New”] sang status: “NEW” --> CLI sẽ render thông tin lên console.

### 3. Data Mapping
- Để đảm bảo Domain không bị phụ thuộc vào cấu trúc của Odoo, em thực hiện mapping dữ liệu như sau:
    - Trạng thái (Status): Ánh xạ giá trị tên từ stage_id[1] (ví dụ: "New", "In Progress") sang Enum TicketStatus.
    - Thẻ (Tags): Chuyển đổi mảng ID tag_ids thành danh sách tên tag hiển thị.
    - Thời gian: Chuyển đổi chuỗi create_date từ Odoo thành định dạng ngày tháng địa phương.

### 4. Error Handling

| Lỗi | Cách xử lý | Thông báo hiển thị |
| :--- | :--- | :--- |
| Mất mạng/ Sai URL | Lỗi ENOTFOUND tại OdooClient/Adapter | Không thể kết nối tới server |
| Sai thông tin đăng nhập | Check uid và trả về false | Xác thực thất bại |
| Không tìm thấy ID | Adapter trả về null, service kiểm tra lại điều kiện | Không tìm thấy ticket |
| Sai định dạng | Commander check requireOption và parseInt | Sai định dạng |
