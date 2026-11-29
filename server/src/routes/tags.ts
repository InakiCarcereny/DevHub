import { Router } from "express";

import { getPostsByTag } from "@/controllers/posts";

const router = Router();

router.get("/:tag/posts", getPostsByTag);

export default router;
