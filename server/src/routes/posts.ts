import { Router } from "express";

import {
  addLike,
  createPost,
  deletePost,
  getPostsByAuthor,
  getRepostsByAuthor,
  getPostById,
  getPosts,
  removeLike,
  updatePost,
} from "@/controllers/posts";

const router = Router();

router.get("/", getPosts);
router.post("/", createPost);
router.get("/author/:handle", getPostsByAuthor);
router.get("/author/:handle/reposts", getRepostsByAuthor);
router.get("/:id", getPostById);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.post("/:id/like", addLike);
router.delete("/:id/like", removeLike);

export default router;
