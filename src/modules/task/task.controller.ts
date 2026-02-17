import { Request, Response } from "express";
import Task from "../../models/Task";
import { createTaskSchema, updateTaskSchema } from "./task.schema";

export const createTask = async (req: any, res: Response) => {
  try {
    const data = createTaskSchema.parse(req.body);

    const task = await Task.create({
      ...data,
      userId: req.user.userId
    });

    res.status(201).json(task);

  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


export const getTasks = async (req: any, res: Response) => {
  const tasks = await Task.find({ userId: req.user.userId });
  res.json(tasks);
};
export const getSingleTask = async (req: any, res: Response) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (task.userId.toString() !== req.user.userId) {
    return res.status(403).json({ message: "Forbidden" });
  }

  res.json(task);
};



export const updateTask = async (req: any, res: Response) => {
  try {
    const data = updateTaskSchema.parse(req.body);

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    if (task.userId.toString() !== req.user.userId) {
      return res.status(403).json({ message: "Forbidden" });
    }

    Object.assign(task, data);
    await task.save();

    res.json(task);

  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};


export const deleteTask = async (req: any, res: Response) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  if (task.userId.toString() !== req.user.userId) {
    return res.status(403).json({ message: "Forbidden" });
  }

  await task.deleteOne();

  res.json({ message: "Task deleted successfully" });
};

