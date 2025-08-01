import { DataTypes } from "sequelize";
import sequelize from "../connection.js";
import PostSchema from "./post.model.js";

let userSchema = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("it has to be more than 6 characters");
          }
        },
      },
    },
    role: {
      type: DataTypes.STRING,
      ENUM: ["admin", "user"],
      allowNull: false,
    },
  },
  {
    hooks: {
      beforeCreate: (user, options) => {
        if (user.name.length <= 2) {
          throw new Error("name has to be more than 2 characters");
        }
      },
    },
  }
);

export default userSchema;

sequelize.sync({ force: false }).then(() => {
  console.log("users table created, if one doesnot exist");
});
