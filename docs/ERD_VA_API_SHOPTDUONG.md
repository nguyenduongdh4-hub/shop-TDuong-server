# Thiết kế ERD & Đặc tả REST API – Đề tài Tiệm bánh ngọt ShopTDuong

Tài liệu thiết kế Cơ sở dữ liệu MySQL (`shoptduong`) và danh sách REST API cho hệ thống thương mại điện tử bán lẻ bánh ngọt & kẹo thủ công **ShopTDuong** (*BTVN Lab 5 & Chuẩn bị Dự án cuối kỳ*).

---

## 1. Sơ đồ Thực thể – Kết hợp (ERD)

- **Hình ảnh ERD trực quan:** `./erd_shoptduong.png`
- **Mã nguồn dbdiagram.io:** `../database/erd.dbml` *(mở `https://dbdiagram.io/d` và dán nội dung file `erd.dbml` để xem/xuất PDF trực tuyến)*.
- **Kịch bản SQL khởi tạo & dữ liệu mẫu (4 danh mục, 12 sản phẩm bánh kẹo):** `../database/schema.sql` và `../database/seed.sql`.

![Sơ đồ ERD CSDL ShopTDuong](./erd_shoptduong.png)

```mermaid
erDiagram
    categories ||--o{ products : "phân loại (1-N)"
    users ||--o{ orders : "đặt mua (1-N)"
    orders ||--|{ order_items : "bao gồm (1-N, CASCADE)"
    products ||--o{ order_items : "xuất hiện trong (1-N)"

    categories {
        INT id PK
        VARCHAR(100) name UK
    }

    products {
        INT id PK
        VARCHAR(200) name
        INT_UNSIGNED price
        VARCHAR(500) image_url
        TEXT description
        INT_UNSIGNED stock
        INT category_id FK
        DATETIME created_at
    }

    users {
        INT id PK
        VARCHAR(100) full_name
        VARCHAR(150) email UK
        VARCHAR(255) password_hash
        ENUM role
        DATETIME created_at
    }

    orders {
        INT id PK
        INT user_id FK
        VARCHAR(100) customer_name
        VARCHAR(20) phone
        VARCHAR(255) address
        INT_UNSIGNED total
        ENUM status
        DATETIME created_at
    }

    order_items {
        INT id PK
        INT order_id FK
        INT product_id FK
        INT_UNSIGNED quantity
        INT_UNSIGNED unit_price
    }
```

---

## 2. Bảng danh sách REST API của hệ thống ShopTDuong

### 2.1. Nhóm API đã triển khai trong Lab 5 (Hệ thống, Danh mục & Sản phẩm)

| STT | Phương thức | Đường dẫn (Endpoint) | Mô tả chức năng | Body / Query đầu vào | Mã trạng thái trả về |
| :-: | :-: | :--- | :--- | :--- | :--- |
| 1 | `GET` | `/api/health` | Kiểm tra trạng thái hoạt động của máy chủ API | Không | `200 OK` |
| 2 | `GET` | `/api/categories` | *(BTVN 2)* Lấy danh sách tên danh mục bánh kẹo không trùng | Không | `200 OK` |
| 3 | `GET` | `/api/products` | Lấy danh sách sản phẩm, hỗ trợ lọc theo từ khóa & danh mục | `?keyword=...&category=...` | `200 OK` |
| 4 | `GET` | `/api/products/:id` | Xem thông tin chi tiết một món bánh kẹo theo `id` | Tham số `:id` | `200 OK`, `404 Not Found` |
| 5 | `POST` | `/api/products` | Thêm mới một sản phẩm bánh kẹo | `{ name, price, category, stock? }` | `201 Created`, `400 Bad Request` |
| 6 | `PUT` | `/api/products/:id` | *(BTVN 3)* Cập nhật thông tin sản phẩm (kiểm tra chặt `price >= 0`) | `{ name?, price?, category?, stock? }` | `200 OK`, `400 Bad Request`, `404 Not Found` |
| 7 | `PATCH` | `/api/products/:id/stock` | *(BTVN 1)* Cập nhật riêng số lượng tồn kho sản phẩm | `{ "stock": số_không_âm }` | `200 OK`, `400 Bad Request`, `404 Not Found` |
| 8 | `DELETE` | `/api/products/:id` | Xóa một sản phẩm khỏi danh sách theo `id` | Tham số `:id` | `204 No Content`, `404 Not Found` |

### 2.2. Nhóm API mở rộng cho Dự án cuối kỳ (Người dùng & Đơn đặt bánh – Buổi 6–9)

| STT | Phương thức | Đường dẫn (Endpoint) | Quyền truy cập | Mô tả nghiệp vụ dự kiến | Mã trạng thái |
| :-: | :-: | :--- | :-: | :--- | :--- |
| 9 | `POST` | `/api/auth/register` | Công khai | Đăng ký tài khoản khách hàng mới (băm mật khẩu `bcrypt`) | `201`, `400`, `409` |
| 10 | `POST` | `/api/auth/login` | Công khai | Đăng nhập nhận mã xác thực JWT | `200`, `401` |
| 11 | `GET` | `/api/auth/me` | Đã đăng nhập | Lấy hồ sơ người dùng hiện tại từ JWT | `200`, `401` |
| 12 | `POST` | `/api/orders` | Khách / User | Tạo đơn đặt bánh mới kèm danh sách `order_items` và trừ `stock` trong Transaction | `201`, `400` |
| 13 | `GET` | `/api/orders` | User / Admin | Khách xem lịch sử đơn của mình; Admin xem toàn bộ đơn hàng | `200`, `401` |
| 14 | `GET` | `/api/orders/:id` | User / Admin | Xem chi tiết đơn đặt bánh và từng dòng `order_items` | `200`, `403`, `404` |
| 15 | `PATCH` | `/api/orders/:id/status` | Admin | Cập nhật trạng thái đơn (`pending` → `confirmed` → `shipping` → `done` / `cancelled`) | `200`, `400`, `403`, `404` |
