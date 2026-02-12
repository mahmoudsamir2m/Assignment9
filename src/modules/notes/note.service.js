import Note from "../../database/models/note.model.js";
import mongoose from "mongoose";

export const createNoteService = async (data, userId) => {
  return await Note.create({ ...data, userId });
};

export const updateNoteService = async (noteId, userId, updateData) => {
  return await Note.findOneAndUpdate({ _id: noteId, userId }, updateData, {
    new: true,
  });
};

export const replaceNoteService = async (noteId, userId, data) => {
  return await Note.findOneAndReplace({ _id: noteId, userId }, data, {
    new: true,
  });
};

export const updateAllTitlesService = async (userId, newTitle) => {
  return await Note.updateMany({ userId }, { title: newTitle });
};

export const deleteNoteService = async (noteId, userId) => {
  return await Note.findOneAndDelete({ _id: noteId, userId });
};

export const paginateNotesService = async (userId, page, limit) => {
  return await Note.find({ userId })
    .sort({ createdAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);
};

export const getNoteByIdService = async (noteId, userId) => {
  return await Note.findOne({ _id: noteId, userId });
};

export const getNoteByContentService = async (userId, content) => {
  return await Note.find({
    userId,
    content: { $regex: content, $options: "i" },
  });
};

export const getNotesWithUserService = async (userId) => {
  return await Note.find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");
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

export const deleteAllNotesService = async (userId) => {
  return await Note.deleteMany({ userId });
};
