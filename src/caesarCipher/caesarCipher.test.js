import caesarCipher from "./caesarCipher.js";

test("is a callable function", () => {
  expect(caesarCipher).toBeInstanceOf(Function);
});

test("ciphers text correctly", () => {
  expect(caesarCipher("abc", 3)).toEqual("def");
});

test("ciphers correctly according to shift count", () => {
  expect(caesarCipher("xyz", 5)).toEqual("cde");
  expect(caesarCipher("xyz", 26)).toEqual("xyz");
});

test("wraps correctly", () => {
  expect(caesarCipher("wxyz", 3)).toEqual("zabc");
});

test("preserves lettercase", () => {
  expect(caesarCipher("CDE", 4)).toEqual("GHI");
  expect(caesarCipher("xYz", 3)).toEqual("aBc");
  expect(caesarCipher("HeLLo", 3)).toEqual("KhOOr");
});

test("ignores punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toEqual("Khoor, Zruog!");
});

test("throws error with invalid arguments", () => {
  expect(() => caesarCipher(4, "CDE")).toThrow();
  expect(() => caesarCipher(null, 7)).toThrow();
  expect(() => caesarCipher(7, null)).toThrow();
});

test("throws error with a negative shift count", () => {
  expect(() => caesarCipher("Hello", -2)).toThrow();
});

test("returns an empty string when given an empty string", () => {
  expect(caesarCipher("", 2)).toEqual("");
});
