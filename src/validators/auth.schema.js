import { z } from "zod";

const strongPassword = z
  .string()
  .min(8, "Mật khẩu tối thiểu 8 ký tự")
  .regex(/[A-Za-z]/, "Mật khẩu phải có chữ")
  .regex(/\d/, "Mật khẩu phải có số");

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Họ tên tối thiểu 2 ký tự").max(100),
  email: z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ")),
  password: strongPassword,
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Email không hợp lệ")),
  password: z.string().min(1, "Nhập mật khẩu"),
});

// BTVN Lab 8: đổi mật khẩu
export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, "Nhập mật khẩu cũ"),
    newPassword: strongPassword,
  })
  .refine((d) => d.oldPassword !== d.newPassword, {
    path: ["newPassword"],
    message: "Mật khẩu mới phải khác mật khẩu cũ",
  });
