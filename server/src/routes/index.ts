import { Router } from "express";

import authRouter from "@/routes/auth";
import bookmarksRoutes from "@/routes/bookmarks.routes";
import commentsRoutes from "@/routes/comments.routes";
import postsRouter from "@/routes/posts";
import tagsRouter from "@/routes/tags";
import usersRoutes from "@/routes/users";

const router = Router();

router.use("/v1/auth", authRouter);
router.use("/v1/bookmarks", bookmarksRoutes);
router.use("/v1/posts", postsRouter);
router.use("/v1/tags", tagsRouter);
router.use("/v1/users", usersRoutes);
router.use("/v1/comments", commentsRoutes);

export default router;
