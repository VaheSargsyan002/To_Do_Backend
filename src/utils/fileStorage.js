const fs = require("fs");
const path = require("path");

const usersFile = path.join(__dirname, "../../data/users.json");
const todosFile = path.join(__dirname, "../../data/todos.json");

// Users storage
const readUsers = () => {
  try {
    const data = fs.readFileSync(usersFile, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const writeUsers = (users) => {
  fs.writeFileSync(
    usersFile,
    JSON.stringify(users.map(normalizeUserForStorage), null, 2),
  );
};

const normalizeUserForStorage = (user) => ({
  name: user.name,
  email: user.email,
  password: user.password,
  id: user.id,
});

const findUserByEmail = (email) => {
  const users = readUsers();
  return users.find((user) => user.email === email);
};

const findUserById = (id) => {
  const users = readUsers();
  return users.find((user) => user.id === id);
};

const createUser = (userData) => {
  const users = readUsers();
  const newUser = {
    ...userData,
    id: users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1,
  };
  users.push(newUser);
  writeUsers(users);
  return newUser;
};

// Todos storage
const readTodos = () => {
  try {
    const data = fs.readFileSync(todosFile, "utf8");
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

const normalizeTodoForStorage = (todo) => ({
  id: todo.id,
  title: todo.title,
  description: todo.description,
  userId: todo.userId,
});

const writeTodos = (todos) => {
  fs.writeFileSync(
    todosFile,
    JSON.stringify(todos.map(normalizeTodoForStorage), null, 2),
  );
};

const createTodo = (todoData) => {
  const todos = readTodos();
  const newTodo = {
    id: todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1,
    title: todoData.title,
    description: todoData.description,
    userId: todoData.userId,
  };
  todos.push(newTodo);
  writeTodos(todos);
  return newTodo;
};

const findTodoById = (id) => {
  const todos = readTodos();
  return todos.find((todo) => todo.id === id);
};

const updateTodo = (id, updateData) => {
  const todos = readTodos();
  const index = todos.findIndex((todo) => todo.id === id);
  if (index === -1) return null;

  todos[index] = {
    id: todos[index].id,
    title: updateData.title !== undefined ? updateData.title : todos[index].title,
    description:
      updateData.description !== undefined
        ? updateData.description
        : todos[index].description,
    userId: todos[index].userId,
  };
  writeTodos(todos);
  return todos[index];
};

const deleteTodo = (id) => {
  const todos = readTodos();
  const filteredTodos = todos.filter((todo) => todo.id !== id);
  writeTodos(filteredTodos);
  return true;
};

const getUserTodos = (userId, page = 1, limit = 10, filter = {}) => {
  const todos = readTodos();

  // Filter by userId
  let filtered = todos.filter((todo) => todo.userId === userId);

  // Apply additional filters
  if (filter.title) {
    filtered = filtered.filter((todo) =>
      todo.title.toLowerCase().includes(filter.title.toLowerCase()),
    );
  }

  // Pagination
  const total = filtered.length;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const data = filtered.slice(startIndex, endIndex);

  return {
    data,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
};

module.exports = {
  // Users
  readUsers,
  writeUsers,
  findUserByEmail,
  findUserById,
  createUser,

  // Todos
  readTodos,
  writeTodos,
  createTodo,
  findTodoById,
  updateTodo,
  deleteTodo,
  getUserTodos,
};
