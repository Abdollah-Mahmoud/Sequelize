import userSchema from "../../../database/models/user.model.js";

export const signUp = async (req, res) => {
  try {
    let { name, email, password, role } = req.body;
    let existUser = await userSchema.findOne({ where: { email } });
    if (existUser) {
      res.json({ message: "user already exists" });
      return;
    } else {
      let addedUser = await userSchema.create({ name, email, password, role });
      res.json({ message: "user added", addedUser });
    }
  } catch (error) {
    console.log(error);
    res.json(error);
  }
};

export const updateUser = async (req, res) => {
  try {
    let { name, email, password } = req.body;
    let { id } = req.params;
    let existUser = await userSchema.findByPk(id);

    if (!existUser) {
      return res.status(404).json({ message: "User not found" });
    } else {
      let updatedUser = await existUser.update({ name, email, password });
      return res.json({ message: "User updated successfully", updatedUser });
    }
  } catch (error) {
    console.error("Error updating user:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const getByEmail = async (req, res) => {
  try {
    let { email } = req.query;
    console.log(email);

    let userData = await userSchema.findOne({ where: { email } });
    console.log(userData);

    if (userData) {
      res.json({ message: "user exist", userData });
    } else {
      res.json({ message: "user not found" });
    }
  } catch (error) {
    console.log(error);
    res.json(error);
  }
};

export const getById = async (req, res) => {
  try {
    let { id } = req.params;
    let userData = await userSchema.findByPk(id, {
      attributes: { exclude: ["role"] },
    });
    if (userData) {
      res.json({ message: "user exist", userData });
    } else {
      res.json({ message: "user not found" });
    }
  } catch (error) {
    console.log(error);
    res.json(error);
  }
};
