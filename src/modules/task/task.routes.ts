import { Router } from "express";
import {
  createTask,
  getTasks,
  getSingleTask,
  updateTask,
  deleteTask
} from "./task.controller";
import { protect } from "../../middlewares/auth.middlewares";

const router = Router();

router.post("/", protect, createTask);
router.get("/", protect, getTasks);
router.get("/:id", protect, getSingleTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
