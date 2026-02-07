import User from "../../database/models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const signup = async (data) => {
  const exists = await User.findOne({ email: data.email });
  if (exists) throw new Error("Email already exists");
  data.password = await bcrypt.hash(data.password, 10);
  data.phone = Buffer.from(data.phone).toString("base64");

  return await User.create(data);
};

export const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error("Invalid email or password");
  }
  const token = jwt.sign({ userId: user._id }, "secret_key", {
    expiresIn: "1h",
  });
  return token;
};
