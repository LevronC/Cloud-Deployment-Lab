import { Router } from "express";
import { requireApiKey } from "../middleware/auth";

type Task = {
  id: number;
  title: string;
  done: boolean;
};

const tasks: Task[] = [
  { id: 1, title: "Confirm deployment readiness", done: false },
  { id: 2, title: "Review security checklist", done: false }
];

const router = Router();

router.get("/api/tasks", (_req, res) => {
  res.status(200).json(tasks);
});

router.post("/api/tasks", requireApiKey, (req, res) => {
  const { title } = req.body as { title?: string };

  if (!title || typeof title !== "string") {
    res.status(400).json({ message: "title is required" });
    return;
  }

  const task: Task = {
    id: tasks.length + 1,
    title,
    done: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

router.patch("/api/tasks/:id/complete", requireApiKey, (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    res.status(404).json({ message: "Task not found" });
    return;
  }

  task.done = true;
  res.status(200).json(task);
});

export default router;
