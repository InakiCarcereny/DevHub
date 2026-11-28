import { Router } from "express";

import postsRouter from "@/routes/posts";
import tagsRouter from "@/routes/tags";

const router = Router();

router.use("/v1/posts", postsRouter);
router.use("/v1/tags", tagsRouter);

export default router;
