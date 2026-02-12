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

export const updateUser = async (userId, data) => {
  if (data.password) {
    throw new Error("Password cannot be updated via this route");
  }
  if (data.email) {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser && existingUser._id.toString() !== userId) {
      throw new Error("Email already in use by another user");
    }
  }

  const updatedUser = await User.findByIdAndUpdate(userId, data, { new: true });
  if (!updatedUser) throw new Error("User not found");

  return updatedUser;
};

export const deleteUser = async (userId) => {
  const deletedUser = await User.findByIdAndDelete(userId);
  if (!deletedUser) throw new Error("User not found");
  return deletedUser;
};

export const getById = async (id) => {
  const user = await User.findById(id).select("-password");
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};
