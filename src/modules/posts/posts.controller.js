import PostSchema from "../../../database/models/post.model.js";

export const addPost = async (req, res) => {
  try {
    let { title, content, userId } = req.body;
    let addedPost = await PostSchema.create({ title, content, userId });
    if (addedPost) {
      res.json({ message: "post added successfully", addedPost });
    } else {
      res.json({ message: "post not added" });
    }
  } catch (error) {
    console.log(error);
    res.json(error);
  }
};

export const deletePost = async (req, res) => {
  try {
    let { id } = req.params;
    let { userId } = req.body;
    let postData = await postSchema.findByPk(id);
    if (postData) {
      if (postData.userId == userId) {
        postData.destroy();
        res.json({ message: "post deleted" });
      } else {
        res.json({ message: "cannot delete post" });
      }
    } else {
      res.json({ message: "post not found" });
    }
  } catch (error) {
    console.log(error);
    res.json(error);
  }
};
