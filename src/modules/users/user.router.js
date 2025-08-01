import { Router } from "express";
import { getByEmail, getById, signUp, updateUser } from "./user.controller.js";

const router = Router();

router.post("/signup", signUp);

router.put("/:id", updateUser);

router.get("/by-email", getByEmail);

router.get("/:id", getById);

export default router;
