import express from "express";
import * as userService from "./users.service.js";
import { auth } from "../../middleware/auth.middleware.js";
import User from "../../database/models/user.model.js";

const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    await userService.signup(req.body);
    res.status(201).json({ message: "User added successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const token = await userService.login(req.body.email, req.body.password);
    res.json({ message: "Login successful", token });
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
});

router.patch("/", auth, async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.userId, req.body, {
    new: true,
  });
  res.json({ message: "User updated", updated });
});

router.get("/", auth, async (req, res) => {
  const user = await User.findById(req.userId);
  res.json(user);
});

export default router;
