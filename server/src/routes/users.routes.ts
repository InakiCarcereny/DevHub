import { Router } from "express";
import {
  follow,
  getFollowers,
  getFollowing,
  getMe,
  getSuggestedUsers,
  getUserById,
  listUsers,
  removeFollower,
  searchUsers,
  unfollow,
  updateMe,
} from "@/controllers/users.controller";

const router = Router();

router.get("/me", getMe);
router.patch("/me", updateMe);
router.delete("/me/followers/:followerId", removeFollower);

router.get("/suggested", getSuggestedUsers);
router.get("/search", searchUsers);

router.get("/", listUsers);
router.get("/:id", getUserById);

router.get("/:id/followers", getFollowers);
router.get("/:id/following", getFollowing);
router.post("/:id/follow", follow);
router.delete("/:id/follow", unfollow);

export default router;
