import express, { json } from "express";
import dbConnection from "./database/connection.js";
import userRouter from "./src/modules/users/user.router.js";
import postRouter from "./src/modules/posts/posts.router.js";
import commentsRouter from "./src/modules/comments/comments.router.js";
const app = express();
const port = 3000;

app.use(express.json());
app.use("/users", userRouter);
app.use("/posts", postRouter);
app.use("/comments", commentsRouter);

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
