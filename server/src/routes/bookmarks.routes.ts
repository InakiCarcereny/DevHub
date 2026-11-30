import { Router } from "express";
import {
  createBookmark,
  deleteBookmark,
  getBookmark,
  listBookmarks,
} from "../controllers/bookmarks.controller";

const router = Router();

router.get("/", listBookmarks);
router.get("/:idPost", getBookmark);
router.post("/", createBookmark);
router.delete("/:idPost", deleteBookmark);

export default router;
