import { Router } from "express";

import usersRoutes from "@/routes/users.routes";

const router = Router();

router.use("/v1/users", usersRoutes);

export default router;
