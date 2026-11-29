import { Router } from "express";

import usersRoutes from "@/routes/users.routes";
import commentsRoutes from "./comments.routes";

const router = Router();

router.use("/v1/users", usersRoutes);
router.use("/v1/comments", commentsRoutes);

export default router;
