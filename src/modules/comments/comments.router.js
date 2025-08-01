import { Router } from "express";
import {
  createComment,
  deleteComment,
  findComment,
  recentComments,
  searchComment,
  specificComment,
  updateComment,
} from "./comments.controller.js";
const router = Router();

router.post("/bulkofcomments", createComment);

router.delete("/:id", deleteComment);

router.put("/:id", updateComment);

router.put("/findCommentForSpecificPostAndUser", findComment);

router.get("/search", searchComment);

router.get("/newest/:postId", recentComments);

router.get("/details/:id", specificComment);

export default router;
