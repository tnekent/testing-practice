import capitalize from "./capitalize.js";

test("capitalize is a callable function", () => {
  expect(capitalize instanceof Function).toBeTruthy();
});

test("capitalizes the first letter of a string", () => {
  let text = "hello world";
  expect(capitalize(text)).toEqual("Hello world");
});

test("capitalizes the first letter of a string 2", () => {
  let text = "foobar";
  expect(capitalize(text)).toEqual("Foobar");
});

test("returns same string that already has a capitalized first letter", () => {
  let text = "JavaScript";
  expect(capitalize(text)).toEqual(text);
});

test("throws an error when the argument passed is not a string", () => {
  expect(() => capitalize(1)).toThrow();
});

test("returns an empty string when passed an empty string", () => {
  expect(capitalize("")).toEqual("");
});
