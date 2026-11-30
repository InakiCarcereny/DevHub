import { Router } from "express";

import { getFollowedTags, getPostsByTag, getTagCard, getTrendingTags } from "@/controllers/tags";

const router = Router();

router.get("/", getTrendingTags);
router.get("/followed", getFollowedTags);
router.get("/:tag", getTagCard);
router.get("/:tag/posts", getPostsByTag);

export default router;
