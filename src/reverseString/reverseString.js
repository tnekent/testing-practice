export default function reverseString(string) {
  if (typeof string !== "string") {
    throw new Error("Expected argument is not a string");
  }
  return string.split("").toReversed().join("");
}
