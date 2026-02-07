import express from "express";
import userRouter from "./modules/users/users.controller.js";
import noteRouter from "./modules/notes/note.controller.js";
import connectDB from "./database/connection.js";
import configService from "./config/config.service.js";

const bootstrap = async () => {
  const app = express();
  app.use(express.json());

  app.use("/users", userRouter);
  app.use("/notes", noteRouter);
  connectDB();
  app.listen(configService.port, () => {
    console.log(` Server running on port ${configService.port}`);
  });
};

export default bootstrap;
