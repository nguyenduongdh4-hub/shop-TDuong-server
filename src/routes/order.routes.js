import { Router } from "express";
import * as orderController from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { requireAuth, requireRole } from "../middlewares/auth.js";
import { orderQuerySchema, orderSchema, orderStatusSchema } from "../validators/order.schema.js";
import { idParamSchema } from "../validators/product.schema.js";

const router = Router();

// Mọi route đơn hàng cần đăng nhập
router.use(requireAuth);

// Quản trị đơn hàng (BTVN Lab 6, dùng cho BTVN 1 Lab 8): chỉ admin
router.get("/", requireRole("admin"), validate(orderQuerySchema, "query"), orderController.getAll);
router.post("/", validate(orderSchema), orderController.create);
// /my phải khai báo trước /:id, nếu không Express hiểu "my" là một id
router.get("/my", orderController.getMine);
router.get("/:id", validate(idParamSchema, "params"), orderController.getById);
router.patch(
  "/:id/status",
  requireRole("admin"),
  validate(idParamSchema, "params"),
  validate(orderStatusSchema),
  orderController.updateStatus
);

export default router;
