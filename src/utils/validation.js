const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePassword = (password) => {
  // Minimum 6 characters
  return password && password.length >= 6;
};

const validateUserRegistration = (data) => {
  const errors = {};

  if (!data.name || data.name.trim() === "") {
    errors.name = "Name is required";
  }

  if (!data.email || !validateEmail(data.email)) {
    errors.email = "Valid email is required";
  }

  if (!validatePassword(data.password)) {
    errors.password = "Password must be at least 6 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

const validateTodoCreation = (data) => {
  const errors = {};

  if (!data.title || data.title.trim() === "") {
    errors.title = "Title is required";
  }

  if (data.title && data.title.length > 200) {
    errors.title = "Title must not exceed 200 characters";
  }

  if (data.description && data.description.length > 1000) {
    errors.description = "Description must not exceed 1000 characters";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

const validatePagination = (page, limit) => {
  const p = parseInt(page) || 1;
  const l = parseInt(limit) || 10;

  return {
    page: p < 1 ? 1 : p,
    limit: l < 1 ? 10 : l > 100 ? 100 : l,
  };
};

module.exports = {
  validateEmail,
  validatePassword,
  validateUserRegistration,
  validateTodoCreation,
  validatePagination,
};
