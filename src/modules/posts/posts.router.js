import { Router } from "express";
import { addPost, deletePost } from "./posts.controller.js";
import commentSchema from "../../../database/models/comment.model.js";
import postSchema from "../../../database/models/post.model.js";
import userSchema from "../../../database/models/user.model.js";

const router = Router();

router.post("/post", addPost);

router.delete("/:id", deletePost);

export default router;
