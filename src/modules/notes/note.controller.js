import express from "express";
import { auth } from "../../middleware/auth.middleware.js";
import * as noteService from "./note.service.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const note = await noteService.createNoteService(req.body, req.userId);
    res.status(201).json({ message: "Note created", note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/paginate-sort", auth, async (req, res) => {
  try {
    const { page = 1, limit = 3 } = req.query;
    const notes = await noteService.paginateNotesService(
      req.userId,
      page,
      limit,
    );
    res.json({ notes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/aggregate", auth, async (req, res) => {
  try {
    const { title } = req.query;
    const notes = await noteService.aggregateNotesService(req.userId, title);
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.patch("/:id", auth, async (req, res) => {
  try {
    const note = await noteService.updateNoteService(
      req.params.id,
      req.userId,
      req.body,
    );
    if (!note) {
      return res.status(404).json({ message: "Note not found or not owner" });
    }
    res.json({ message: "updated", note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
