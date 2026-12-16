import * as Order from "../models/order.model.js";
import { HttpError } from "../utils/HttpError.js";

// userId luôn lấy từ token, không bao giờ lấy từ body client gửi lên
export async function create(req, res) {
  const order = await Order.create({ ...req.valid.body, userId: req.user.id });
  res.status(201).json(order);
}

export async function getMine(req, res) {
  res.json(await Order.findByUser(req.user.id));
}

// Xem đơn của người khác: trả 404 thay vì 403 để không lộ đơn đó có tồn tại
export async function getById(req, res) {
  const order = await Order.findById(req.valid.params.id);
  if (!order || (order.userId !== req.user.id && req.user.role !== "admin")) {
    throw new HttpError(404, "Không tìm thấy đơn hàng");
  }
  res.json(order);
}

// Admin
export async function getAll(req, res) {
  res.json(await Order.findAll(req.valid.query));
}

// Admin
export async function updateStatus(req, res) {
  res.json(await Order.updateStatus(req.valid.params.id, req.valid.body.status));
}
