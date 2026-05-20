const {
  createTodo,
  findTodoById,
  updateTodo,
  deleteTodo,
  getUserTodos,
} = require("../utils/fileStorage");
const {
  validateTodoCreation,
  validatePagination,
} = require("../utils/validation");

const createTodoItem = (req, res) => {
  try {
    const { title, description } = req.body;

    // Validate input
    const validation = validateTodoCreation({ title, description });
    if (!validation.isValid) {
      return res.status(400).json({ errors: validation.errors });
    }

    // Create todo
    const todo = createTodo({
      title,
      description: description || "",
      userId: req.user.id,
    });

    res.status(201).json({
      id: todo.id,
      title: todo.title,
      description: todo.description,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getTodos = (req, res) => {
  try {
    const { page, limit, title } = req.query;

    // Validate pagination
    const { page: validPage, limit: validLimit } = validatePagination(
      page,
      limit,
    );

    // Build filter object
    const filter = {};
    if (title) {
      filter.title = title;
    }

    // Get todos
    const result = getUserTodos(req.user.id, validPage, validLimit, filter);

    // Format response
    const formattedData = result.data.map((todo) => ({
      id: todo.id,
      title: todo.title,
      description: todo.description,
    }));

    res.json({
      data: formattedData,
      page: result.page,
      limit: result.limit,
      total: result.total,
      pages: result.pages,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getTodoById = (req, res) => {
  try {
    const { id } = req.params;

    const todo = findTodoById(parseInt(id));
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (todo.userId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json({
      id: todo.id,
      title: todo.title,
      description: todo.description,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updateTodoItem = (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // Find todo
    const todo = findTodoById(parseInt(id));
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Check authorization
    if (todo.userId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    if (title === undefined && description === undefined) {
      return res.status(400).json({
        message: "Title or description is required",
      });
    }

    // Validate updated input
    if (title !== undefined || description !== undefined) {
      const validation = validateTodoCreation({
        title: title !== undefined ? title : todo.title,
        description: description !== undefined ? description : todo.description,
      });
      if (!validation.isValid) {
        return res.status(400).json({ errors: validation.errors });
      }
    }

    // Update todo
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;

    const updatedTodo = updateTodo(parseInt(id), updateData);

    res.json({
      id: updatedTodo.id,
      title: updatedTodo.title,
      description: updatedTodo.description,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error exist", error: error.message });
  }
};

const deleteTodoItem = (req, res) => {
  try {
    const { id } = req.params;

    // Find todo
    const todo = findTodoById(parseInt(id));
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    // Check authorization
    if (todo.userId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Delete todo
    deleteTodo(parseInt(id));

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  createTodoItem,
  getTodos,
  getTodoById,
  updateTodoItem,
  deleteTodoItem,
};
