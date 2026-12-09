import { products, generateId } from "../data/products.js";

function isValidProductPayload({ name, price, category, stock }) {
  if (typeof name !== "string" || !name.trim()) return false;
  if (typeof category !== "string" || !category.trim()) return false;
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) return false;
  if (typeof stock !== "number" || !Number.isFinite(stock) || stock < 0) return false;
  return true;
}

// GET /api/products?keyword=quy&category=Bánh nướng
export function getAll(req, res) {
  const { keyword = "", category } = req.query;
  const kw = String(keyword).toLowerCase();
  const result = products.filter(
    (p) => p.name.toLowerCase().includes(kw) && (!category || p.category === category)
  );
  res.json(result);
}

// GET /api/products/:id
export function getById(req, res) {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
}

// POST /api/products
export function create(req, res) {
  const { name, price, category, stock = 0 } = req.body ?? {};
  if (!isValidProductPayload({ name, price, category, stock })) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }
  const product = {
    id: generateId(),
    name: name.trim(),
    price,
    category: category.trim(),
    stock,
  };
  products.push(product);
  res.status(201).json(product); // 201 Created
}

// PUT /api/products/:id (BTVN 3: bổ sung kiểm tra hợp lệ giống create, chặn price âm)
export function update(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }

  const candidate = { ...products[index], ...body, id: products[index].id };
  if (!isValidProductPayload(candidate)) {
    return res.status(400).json({ message: "Thiếu name, category hoặc price không hợp lệ" });
  }

  products[index] = {
    ...candidate,
    name: candidate.name.trim(),
    category: candidate.category.trim(),
  };
  res.json(products[index]);
}

// PATCH /api/products/:id/stock (BTVN 1: chỉ nhận { "stock": số }, trả 400 nếu âm)
export function updateStock(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }

  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return res.status(400).json({ message: 'Chỉ nhận dữ liệu dạng { "stock": số }' });
  }

  const keys = Object.keys(body);
  const { stock } = body;
  if (
    keys.length !== 1 ||
    keys[0] !== "stock" ||
    typeof stock !== "number" ||
    !Number.isFinite(stock) ||
    stock < 0
  ) {
    return res.status(400).json({ message: 'Chỉ nhận { "stock": số } và stock không được âm' });
  }

  products[index] = { ...products[index], stock };
  res.json(products[index]);
}

// DELETE /api/products/:id
export function remove(req, res) {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  products.splice(index, 1);
  res.status(204).end(); // 204 No Content
}
