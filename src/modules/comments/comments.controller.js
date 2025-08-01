import commentSchema from "../../../database/models/comment.model.js";

export const createComment = async (req, res) => {
  try {
    let comments = req.body;
    let addedComment = await commentSchema.bulkCreate(comments);
    res.json({ message: "comments added", addedComment });
  } catch (error) {
    res.json(error);
  }
};

export const deleteComment = async (req, res) => {
  try {
    let { id } = req.params;
    let { userId } = req.body;
    let commentData = await commentSchema.findByPk(id);
    if (commentData) {
      if (commentData.userId == userId) {
        commentData.destroy();
        res.json({ message: "comment deleted" });
      } else {
        res.json({ message: "you cannot delete comment" });
      }
    }
  } catch (error) {
    res.json(error);
  }
};

export const updateComment = async (req, res) => {
  let { id } = req.params;
  let { userId } = req.body;
  let commentData = await commentSchema.findByPk(id);

  if (commentData) {
    if (commentData.userId == userId) {
      commentData.content = req.body.content;
      await commentData.save();
      res.json({ message: "comment updated" });
    } else {
      res.json({ message: "you cannot update this comment" });
    }
  } else {
    res.json({ message: "comment not found" });
  }
};

export const findComment = async (req, res) => {
  try {
    const { postId, userId, content } = req.body;
    const existingComment = await commentSchema.findOne({
      where: { postId, userId, content },
    });
    if (existingComment) {
      return res.json({
        message: "Comment already exists",
        comment: existingComment,
      });
    }
    const newComment = await commentSchema.create({ postId, userId, content });
    res.json({ message: "Comment added successfully", comment: newComment });
  } catch (error) {
    console.error(error);
    res.json(error);
  }
};

export const searchComment = async (req, res) => {
  try {
    const { word } = req.query;
    if (!word) {
      res.json({ error: "Please give a word " });
    }
    const data = await commentschema.findAll({
      where: {
        content: {
          [op.Like]: `%${word}%`,
        },
      },
    });
    console.log(data);
    res.json({ message: "Comments found", data });
  } catch (error) {
    res.json(error);
  }
};

export const recentComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const comments = await commentschema.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });
    if (comments.length === 0) {
      return res.json({ message: "No comments found" });
    }
    res.json({
      message: `3 most recent comments ${postId}`,
      comments,
    });
  } catch (error) {
    res.json(error);
  }
};

export const specificComment = async (req, res) => {
  const { id } = req.params;
  const comment = await commentschema.findByPK(id, {
    include: [
      {
        model: userSchema,
        attributes: ["id", "name"],
      },
      {
        model: PostSchema,
        attributes: ["id", "title"],
      },
    ],
  });

  if (!comment) {
    return res.json({ message: "comment not found" });
  }
  res.json({ message: "comment details retrieved successfully", comment });
};
