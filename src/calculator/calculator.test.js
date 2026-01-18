import calculator from "./calculator.js";

test("calculator is a module", () => {
  expect(calculator).toBeDefined();
  expect(typeof calculator).toEqual("object");
});

describe("calculator.add", () => {
  test("calculator has an add function", () => {
    expect(calculator).toHaveProperty("add");
    expect(calculator.add).toBeInstanceOf(Function);
  });

  test("adds two numbers and results their sum", () => {
    expect(calculator.add(1, 2)).toEqual(3);
    expect(calculator.add(27, 42)).toEqual(69);
  });

  test("throws an error when one of the arguments is not a number", () => {
    expect(() => calculator.add(3, "4")).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.add(undefined, 4)).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.add("hello", [])).toThrow(
      "Both arguments should be numbers",
    );
  });
});

describe("calculator.subtract", () => {
  test("calculator has a subtract function", () => {
    expect(calculator).toHaveProperty("subtract");
    expect(calculator.subtract).toBeInstanceOf(Function);
  });

  test("subtracts two numbers and results in their difference", () => {
    expect(calculator.subtract(5, 2)).toEqual(3);
    expect(calculator.subtract(27, 32)).toEqual(-5);
  });

  test("throws an error when one of the arguments is not a number", () => {
    expect(() => calculator.subtract(3, "4")).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.subtract(undefined, 4)).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.subtract("hello", [])).toThrow(
      "Both arguments should be numbers",
    );
  });
});

describe("calculator.multiply", () => {
  test("calculator has a multiply function", () => {
    expect(calculator).toHaveProperty("multiply");
    expect(calculator.multiply).toBeInstanceOf(Function);
  });

  test("multiplies two numbers and results in their product", () => {
    expect(calculator.multiply(5, 5)).toEqual(25);
    expect(calculator.multiply(324, 729)).toEqual(236196);
  });

  test("throws an error when one of the arguments is not a number", () => {
    expect(() => calculator.multiply(3, "4")).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.multiply(undefined, 4)).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.multiply("hello", [])).toThrow(
      "Both arguments should be numbers",
    );
  });
});

describe("calculator.divide", () => {
  test("calculator has a divide function", () => {
    expect(calculator).toHaveProperty("divide");
    expect(calculator.divide).toBeInstanceOf(Function);
  });

  test("divides two numbers and results in their quotient", () => {
    expect(calculator.divide(20, 2)).toEqual(10);
    expect(calculator.divide(98, 7)).toEqual(14);
  });

  test("throws an error when attempting to divide by zero", () => {
    expect(() => calculator.divide(9, 0)).toThrow("Cannot divide by zero");
  });

  test("throws an error when one of the arguments is not a number", () => {
    expect(() => calculator.divide(3, "4")).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.divide(undefined, 4)).toThrow(
      "Both arguments should be numbers",
    );
    expect(() => calculator.divide("hello", [])).toThrow(
      "Both arguments should be numbers",
    );
  });
});
