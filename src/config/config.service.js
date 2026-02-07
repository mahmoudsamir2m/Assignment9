import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.resolve(__dirname, "./.env"),
});



export default {
  port: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI,
};
