import analyzeArray from "./analyzeArray.js";

test("is a callable function", () => {
  expect(analyzeArray).toBeInstanceOf(Function);
});

test("calculates the average of the array", () => {
  let array = [1, 2, 3, 4, 5];
  expect(analyzeArray(array)).toHaveProperty("average", 3);
});

test("calculates the minimum of the array", () => {
  let array = [1, 2, 3, 4, 5];
  expect(analyzeArray(array)).toHaveProperty("min", 1);
});

test("calculates the maximum of the array", () => {
  let array = [1, 2, 3, 4, 5];
  expect(analyzeArray(array)).toHaveProperty("max", 5);
});

test("returns an object containing the average, min, max, and length", () => {
  let array = [1, 2, 3, 4, 5];
  expect(analyzeArray(array)).toMatchObject({
    average: 3,
    min: 1,
    max: 5,
    length: 5,
  });
});

test("calculates the length of the array", () => {
  let array = [1, 2, 3, 4, 5];
  expect(analyzeArray(array)).toHaveProperty("length", 5);
});

test("throws error if the passed argument is not an array", () => {
  expect(() => analyzeArray(null)).toThrow("Passed argument is not an array");
  expect(() => analyzeArray("Hello")).toThrow(
    "Passed argument is not an array",
  );
  expect(() => analyzeArray({})).toThrow("Passed argument is not an array");
});

test("throws error if the array has non-number elements", () => {
  let array = [1, 2, "hey", 4, null];
  expect(() => analyzeArray(array)).toThrow(
    "Passed argument contains non-number elements",
  );
});

test("is valid for an empty array", () => {
  expect(analyzeArray([])).toMatchObject({
    average: null,
    min: null,
    max: null,
    length: 0,
  });
});
