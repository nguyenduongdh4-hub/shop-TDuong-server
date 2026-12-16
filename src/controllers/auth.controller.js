import bcrypt from "bcryptjs";
import * as User from "../models/user.model.js";
import { signToken } from "../utils/token.js";
import { HttpError } from "../utils/HttpError.js";

const SALT_ROUNDS = 10;

export async function register(req, res) {
  const { fullName, email, password } = req.valid.body;
  if (await User.findByEmail(email)) {
    throw new HttpError(409, "Email đã được đăng ký");
  }
  // Băm mật khẩu trước khi lưu: CSDL bị lộ cũng không đọc được mật khẩu gốc
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ fullName, email, passwordHash });
  res.status(201).json({ user, token: signToken(user) });
}

export async function login(req, res) {
  const { email, password } = req.valid.body;
  const found = await User.findByEmail(email);
  // Cùng một thông báo cho "sai email" và "sai mật khẩu" để không lộ email nào tồn tại
  const ok = found && (await bcrypt.compare(password, found.passwordHash));
  if (!ok) throw new HttpError(401, "Email hoặc mật khẩu không đúng");
  const { passwordHash: _omit, ...user } = found;
  res.json({ user, token: signToken(user) });
}

export async function me(req, res) {
  res.json(req.user);
}

// BTVN Lab 8: kiểm tra mật khẩu cũ bằng bcrypt.compare rồi mới lưu mật khẩu mới
// shortcut: token cũ vẫn dùng được tới khi hết hạn (JWT không thu hồi được); cần thì thêm cột password_changed_at và so với iat
export async function changePassword(req, res) {
  const { oldPassword, newPassword } = req.valid.body;
  const hash = await User.findPasswordHash(req.user.id);
  // 400 chứ không 401: 401 sẽ làm front-end tự đăng xuất người dùng
  if (!(await bcrypt.compare(oldPassword, hash))) {
    throw new HttpError(400, "Mật khẩu cũ không đúng");
  }
  await User.updatePassword(req.user.id, await bcrypt.hash(newPassword, SALT_ROUNDS));
  res.json({ message: "Đổi mật khẩu thành công" });
}
