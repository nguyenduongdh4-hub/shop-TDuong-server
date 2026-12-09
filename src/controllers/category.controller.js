import { products } from "../data/products.js";

// GET /api/categories (BTVN 2: trả danh sách tên danh mục không trùng)
export function getAll(req, res) {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json(categories);
}
