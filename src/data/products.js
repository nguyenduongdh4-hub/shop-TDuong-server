// Buổi 5: dữ liệu tạm trong bộ nhớ cho tiệm bánh kẹo ShopTDuong. Tắt server là mất thay đổi.
// Buổi 6 sẽ thay bằng CSDL MySQL (shoptduong).
export const products = [
  { id: 1, name: "Bánh quy bơ Đan Mạch", price: 135000, category: "Bánh nướng", stock: 15 },
  { id: 2, name: "Kẹo dẻo gấu trái cây", price: 45000, category: "Kẹo dẻo", stock: 24 },
  { id: 3, name: "Socola tươi Truffle Bỉ", price: 165000, category: "Socola", stock: 0 },
  { id: 4, name: "Bánh Mochi dâu tây nhân đậu đỏ", price: 85000, category: "Bánh lạnh", stock: 12 },
  { id: 5, name: "Bánh bông lan mật ong Castella", price: 95000, category: "Bánh nướng", stock: 4 },
  { id: 6, name: "Hộp Macaron Pháp nhiều vị", price: 180000, category: "Bánh lạnh", stock: 3 },
];

let nextId = products.length + 1;
export const generateId = () => nextId++;
