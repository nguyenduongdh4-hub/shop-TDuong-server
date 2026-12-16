# ShopTDuong Server – Lab 8 (tài khoản, phân quyền và bảo mật)

Back-end REST API cho cửa hàng bánh ngọt & kẹo thủ công **ShopTDuong** (*học phần Công nghệ lập trình hiện đại – Buổi 5, 6*), đọc/ghi MySQL thật qua `mysql2`, kiểm tra dữ liệu bằng `zod`, đặt hàng trừ tồn kho bằng transaction; đăng ký/đăng nhập (bcrypt, JWT), phân quyền khách/admin, helmet và giới hạn số lần đăng nhập.

## Cấu trúc thư mục

```text
shop-TDuong-server/
├── database/
│   ├── schema.sql               # Thiết kế CSDL MySQL shoptduong (5 bảng, PK, FK)
│   ├── seed.sql                 # Dữ liệu mẫu: 4 danh mục & 12 sản phẩm bánh kẹo
│   └── erd.dbml                 # Mã nguồn sơ đồ ERD cho dbdiagram.io (BTVN 4)
├── docs/
│   ├── erd_shoptduong.png       # Hình vẽ sơ đồ ERD 5 bảng CSDL ShopTDuong
│   └── ERD_VA_API_SHOPTDUONG.md # Đặc tả ERD & Bảng danh sách REST API (BTVN 4)
├── src/
│   ├── config/db.js               # Pool kết nối MySQL (cấu hình từ .env)
│   ├── models/                    # Nơi duy nhất viết SQL (product, category, order)
│   ├── validators/                # Schema zod cho body, query, :id, đơn hàng
│   ├── middlewares/
│   │   ├── validate.js            # Kiểm tra dữ liệu, trả 400 kèm danh sách errors
│   │   └── errorHandler.js        # 404 và xử lý lỗi chung (400/404/409/500)
│   ├── controllers/               # product, category, order
│   ├── routes/                    # /api/products, /api/categories, /api/orders
│   ├── middlewares/auth.js        # requireAuth (JWT), requireRole (admin)
│   ├── scripts/create-admin.js    # Tạo/cập nhật tài khoản admin
│   ├── utils/HttpError.js         # Lỗi kèm mã HTTP
│   ├── utils/token.js             # Ký và kiểm tra JWT
│   ├── app.js                     # Cấu hình Express, routes, middleware lỗi
│   └── server.js                  # Thử kết nối MySQL rồi mở cổng PORT
├── .env.example                   # Các biến cần có (PORT, DB_*, CLIENT_URL, JWT_*), không chứa giá trị thật
├── .gitignore
├── package.json
└── requests.http                  # Kịch bản kiểm thử REST Client trong VS Code
```

## Hướng dẫn khởi chạy

1. **Khởi tạo CSDL MySQL (`shoptduong`):**
   - Bật MySQL trong **XAMPP Control Panel** (hoặc MySQL Server 8).
   - Chạy lần lượt `database/schema.sql` rồi `database/seed.sql` trong MySQL Workbench hoặc phpMyAdmin.

2. **Chạy máy chủ Express:**
   ```bash
   cp .env.example .env   # sửa DB_PASSWORD; JWT_SECRET là chuỗi ngẫu nhiên >= 32 ký tự
   npm install
   npm run create-admin -- admin@shoptduong.vn MatKhau123 "Quản trị viên"
   npm run dev
   ```
   Terminal in `Đã kết nối MySQL: shoptduong`, server lắng nghe tại `http://localhost:4000`.

3. **Kiểm thử API:**
   - Mở tệp `requests.http` bằng extension **REST Client** trong VS Code và bấm `Send Request` trên từng mục.
   - Lọc sản phẩm: `GET /api/products?keyword=&categoryId=&inStock=true&sort=price_asc&page=1&limit=12`.
   - Chỉ sửa tồn kho (admin, BTVN Lab 5): `PATCH /api/products/:id/stock` với body `{ "stock": 15 }`.
