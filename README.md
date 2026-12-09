# ShopTDuong Server – Lab 5 (CSDL MySQL & REST API với Express)

Back-end REST API đầu tiên cho cửa hàng bánh ngọt & kẹo thủ công **ShopTDuong** (*học phần Công nghệ lập trình hiện đại – Buổi 5*).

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
│   ├── controllers/
│   │   ├── category.controller.js # BTVN 2: Xử lý GET /api/categories
│   │   └── product.controller.js  # CRUD sản phẩm + BTVN 1 (PATCH stock) + BTVN 3 (validate PUT)
│   ├── data/
│   │   └── products.js            # Dữ liệu sản phẩm tạm trong bộ nhớ (Buổi 5)
│   ├── routes/
│   │   ├── category.routes.js
│   │   └── product.routes.js
│   ├── app.js                     # Cấu hình Express, CORS, JSON middleware, routes, 404
│   └── server.js                  # Khởi chạy HTTP server tại cổng PORT
├── .env.example
├── .gitignore
├── package.json
└── requests.http                  # Bộ 14 kịch bản kiểm thử REST Client trong VS Code
```

## Hướng dẫn khởi chạy

1. **Khởi tạo CSDL MySQL (`shoptduong`):**
   - Bật MySQL trong **XAMPP Control Panel** (hoặc MySQL Server 8).
   - Chạy lần lượt `database/schema.sql` rồi `database/seed.sql` trong MySQL Workbench hoặc phpMyAdmin.

2. **Chạy máy chủ Express:**
   ```bash
   cp .env.example .env
   npm install
   npm run dev
   ```
   Server mặc định lắng nghe tại `http://localhost:4000`.

3. **Kiểm thử API:**
   - Mở tệp `requests.http` bằng extension **REST Client** trong VS Code và bấm `Send Request` trên từng mục.
