import { Router } from "express";

import postsRouter from "@/routes/posts";
import tagsRouter from "@/routes/tags";
import usersRoutes from "@/routes/users.routes";

const router = Router();

router.use("/v1/posts", postsRouter);
router.use("/v1/tags", tagsRouter);
router.use("/v1/users", usersRoutes);

export default router;
