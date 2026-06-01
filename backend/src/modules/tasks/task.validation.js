const { z } = require("zod");

const taskFields = {
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(1000).optional().default(""),
  status: z.enum(["todo", "in-progress", "done"]).optional()
};

const createTaskSchema = z.object({
  body: z.object(taskFields),
  params: z.object({}),
  query: z.object({})
});

const updateTaskSchema = z.object({
  body: z.object(taskFields).partial().refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required"
  }),
  params: z.object({ id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid task id") }),
  query: z.object({})
});

const taskIdSchema = z.object({
  body: z.object({}),
  params: z.object({ id: z.string().regex(/^[a-f\d]{24}$/i, "Invalid task id") }),
  query: z.object({})
});

module.exports = { createTaskSchema, updateTaskSchema, taskIdSchema };
