export const sanitizeString = (val) => {
  if (typeof val !== 'string') return '';
  return val.replace(/[<>]/g, '').trim();
};

export const validateRegisterInput = ({ name, email, password }) => {
  const errors = [];
  if (!name || sanitizeString(name).length < 2) {
    errors.push('Name must be at least 2 characters long.');
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Please provide a valid email address.');
  }
  if (!password || String(password).length < 6) {
    errors.push('Password must be at least 6 characters long.');
  }
  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateFoodInput = ({ name, price, category, image }) => {
  const errors = [];
  if (!name || sanitizeString(name).length < 2) errors.push('Dish name is required.');
  if (price === undefined || Number(price) <= 0) errors.push('Valid dish price is required.');
  if (!category) errors.push('Category is required.');
  if (!image) errors.push('High-resolution dish photography URL is required.');
  return {
    isValid: errors.length === 0,
    errors,
  };
};
