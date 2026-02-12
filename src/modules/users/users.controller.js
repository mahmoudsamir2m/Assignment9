import express from "express";
import * as userService from "./users.service.js";
import { auth } from "../../middleware/auth.middleware.js";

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
  try {
    // req.userId comes from the auth middleware (token)
    const updated = await userService.updateUser(req.userId, req.body);
    res.json({ message: "User updated", updated });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
router.delete("/", auth, async (req, res) => {
  try {
    await userService.deleteUser(req.userId);
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/", auth, async (req, res) => {
  try {
    const user = await userService.getById(req.userId);
    res.json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

export default router;
