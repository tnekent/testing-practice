import reverseString from "./reverseString.js";

test("is a callable function", () => {
  expect(reverseString instanceof Function).toBeTruthy();
});

test("reverses a string", () => {
  let text = "Hello world";
  expect(reverseString(text)).toEqual("dlrow olleH");
});

test("reverses a string 2", () => {
  let text = "foobar";
  expect(reverseString(text)).toEqual("raboof");
});

test("reverses a reversed string back to normal", () => {
  let text = "dlrow olleH";
  expect(reverseString(text)).toEqual("Hello world");
});

test("throws an error if the passed argument is not a string", () => {
  expect(() => reverseString(10)).toThrow("Expected argument is not a string");
});
