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

router.patch("/all", auth, async (req, res) => {
  try {
    const { title } = req.body;
    const result = await noteService.updateAllTitlesService(req.userId, title);
    res.json({ message: "Notes updated", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete("/", auth, async (req, res) => {
  try {
    const result = await noteService.deleteAllNotesService(req.userId);
    res.json({ message: "All notes deleted", result });
  } catch (error) {
    res.status(500).json({ message: error.message });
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

router.get("/note-by-content", auth, async (req, res) => {
  try {
    const { content } = req.query;
    const notes = await noteService.getNoteByContentService(
      req.userId,
      content,
    );
    res.json({ notes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/note-with-user", auth, async (req, res) => {
  try {
    const notes = await noteService.getNotesWithUserService(req.userId);
    res.json({ notes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put("/replace/:id", auth, async (req, res) => {
  try {
    const note = await noteService.replaceNoteService(
      req.params.id,
      req.userId,
      req.body,
    );
    if (!note)
      return res
        .status(404)
        .json({ message: "Note not found or unauthorized" });
    res.json({ message: "Note replaced", note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/:id", auth, async (req, res) => {
  try {
    const note = await noteService.updateNoteService(
      req.params.id,
      req.userId,
      req.body,
    );
    if (!note)
      return res
        .status(404)
        .json({ message: "Note not found or unauthorized" });
    res.json({ message: "Note updated", note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const note = await noteService.deleteNoteService(req.params.id, req.userId);
    if (!note)
      return res
        .status(404)
        .json({ message: "Note not found or unauthorized" });
    res.json({ message: "Note deleted", note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get("/:id", auth, async (req, res) => {
  try {
    const note = await noteService.getNoteByIdService(
      req.params.id,
      req.userId,
    );
    if (!note)
      return res
        .status(404)
        .json({ message: "Note not found or unauthorized" });
    res.json({ note });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

export default router;
