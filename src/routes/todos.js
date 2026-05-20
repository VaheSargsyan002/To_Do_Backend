const express = require("express");
const { authenticate } = require("../middleware/user-authorization");
const {
  createTodoItem,
  getTodos,
  getTodoById,
  updateTodoItem,
  deleteTodoItem,
} = require("../controllers/todoController");

const router = express.Router();

// All todo routes require authentication
router.get("/", authenticate, getTodos);
router.get("/:id", authenticate, getTodoById);
router.post("/", authenticate, createTodoItem);
router.put("/:id", authenticate, updateTodoItem);
router.delete("/:id", authenticate, deleteTodoItem);

module.exports = router;
