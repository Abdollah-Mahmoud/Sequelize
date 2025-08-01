import { DataTypes } from "sequelize";
import sequelize from "../../database/connection.js";
import CommentSchema from "./comment.model.js";

const PostSchema = sequelize.define(
  "Post",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "id",
      },
    },
  },
  {
    paranoid: true,
    timestamps: true,
    tableName: "posts",
  }
);

sequelize.sync({ force: false }, () => {
  console.log("posts table created, if one doesn't exist");
});

export default PostSchema;
