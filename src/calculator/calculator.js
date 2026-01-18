function validateNumberTypes(x, y) {
  if (typeof x !== "number" || typeof y !== "number")
    throw new Error("Both arguments should be numbers");
}

function add(x, y) {
  validateNumberTypes(x, y);
  return x + y;
}

function subtract(x, y) {
  validateNumberTypes(x, y);
  return x - y;
}

function multiply(x, y) {
  validateNumberTypes(x, y);
  return x * y;
}

function divide(x, y) {
  validateNumberTypes(x, y);
  if (y === 0) throw new Error("Cannot divide by zero");
  return x / y;
}

export default {
  add,
  subtract,
  multiply,
  divide,
};
