-- ShopTDuong (ShopMini) – Dữ liệu mẫu: 4 danh mục và 12 sản phẩm bánh kẹo thủ công
SET NAMES utf8mb4;
USE shoptduong;

INSERT INTO categories (name) VALUES
  ('Bánh nướng'),
  ('Kẹo dẻo'),
  ('Socola'),
  ('Bánh lạnh');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Bánh quy bơ Đan Mạch',            135000, '/images/banh-quy-bo.jpg',      'Hộp bánh quy bơ giòn tan nướng theo công thức Đan Mạch truyền thống, thơm lừng vị bơ sữa nguyên chất.', 15, 1),
  ('Kẹo dẻo gấu trái cây',             45000, '/images/keo-deo-trai-cay.jpg', 'Kẹo dẻo hình gấu nhiều màu sắc với hương nước ép cam, dâu, táo và chanh tươi mát, dẻo mềm vui miệng.', 24, 2),
  ('Socola tươi Truffle Bỉ',          165000, '/images/socola-tuoi.jpg',      'Viên socola tươi thủ công phủ socola đen nguyên chất kiểu Bỉ, nhân ganache mềm tan ngay đầu lưỡi.',      0, 3),
  ('Bánh Mochi dâu tây nhân đậu đỏ',   85000, '/images/banh-mochi-dau.jpg',   'Vỏ bánh nếp Nhật dẻo mịn ôm trọn nhân đậu đỏ ngọt dịu cùng trái dâu tây tươi mọng nước bên trong.',     12, 4),
  ('Bánh bông lan mật ong Castella',   95000, '/images/bong-lan-kem.jpg',     'Bánh bông lan Castella nướng vàng ươm, cốt bánh xốp mềm ẩm mịn quyện hương mật ong tự nhiên.',           4, 1),
  ('Hộp Macaron Pháp nhiều vị',       180000, '/images/macaron-phap.jpg',     'Bộ sưu tập bánh Macaron Pháp vỏ hạnh nhân giòn nhẹ kết hợp nhân kem chanh vàng, dâu rừng và trà xanh.',  3, 4),
  ('Bánh sừng bò Croissant bơ Pháp',   55000, '/images/banh-quy-bo.jpg',      'Bánh Croissant ngàn lớp nướng giòn rụm bên ngoài, ruột mềm thơm bơ lạt Pháp cao cấp.',                  18, 1),
  ('Kẹo dẻo Marshmallow vị dâu sữa',   38000, '/images/keo-deo-trai-cay.jpg', 'Kẹo bông đường Marshmallow xốp mềm tan nhẹ, hòa quyện hương dâu tây và sữa tươi ngọt dịu.',              30, 2),
  ('Thanh Socola đen 72% hạt phỉ',    125000, '/images/socola-tuoi.jpg',      'Socola đen nguyên chất 72% cacao kết hợp hạt phỉ rang giòn bùi, vị đắng thanh hậu ngọt.',               10, 3),
  ('Bánh Tiramisu cacao Ý hộp vuông', 115000, '/images/banh-mochi-dau.jpg',   'Bánh lạnh Tiramisu lớp kem phô mai Mascarpone béo mịn thấm vị cà phê Espresso và bột cacao nguyên chất.', 8, 4),
  ('Bánh su kem vỏ giòn Choux',        68000, '/images/bong-lan-kem.jpg',     'Hộp 4 bánh su kem vỏ giòn Craquelin nhân kem trứng vani mát lạnh làm tươi mỗi sáng.',                   14, 4),
  ('Kẹo dẻo cuộn cầu vồng chua ngọt',  42000, '/images/keo-deo-trai-cay.jpg', 'Dải kẹo dẻo trái cây tổng hợp phủ đường chua ngọt kích thích vị giác, đóng gói tiện lợi.',              22, 2);
