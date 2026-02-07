import Note from "../../database/models/note.model.js";
import mongoose from "mongoose";

export const createNoteService = async (data, userId) => {
  return await Note.create({ ...data, userId });
};

export const paginateNotesService = async (userId, page, limit) => {
  return await Note.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);
};

export const aggregateNotesService = async (userId, title) => {
  return await Note.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        title: { $regex: title || "", $options: "i" },
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    { $project: { "user.name": 1, "user.email": 1, title: 1, createdAt: 1 } },
  ]);
};

export const updateNoteService = async (noteId, userId, updateData) => {
  const note = await Note.findOne({ _id: noteId, userId });
  if (!note) return null;

  Object.assign(note, updateData);
  await note.save();
  return note;
};
