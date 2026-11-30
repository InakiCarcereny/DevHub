import { Router } from "express";
import {
  createComment,
  deleteComment,
  getComment,
  listComments,
  patchComment,
  replaceComment,
} from "../controllers/comments.controller";

const router = Router();

router.get("/", listComments);
router.get("/:id", getComment);
router.post("/", createComment);
router.put("/:id", replaceComment);
router.patch("/:id", patchComment);
router.delete("/:id", deleteComment);

export default router;
