const lowercaseA = 97;
const lowercaseZ = 122;
const uppercaseA = 65;
const uppercaseZ = 90;

function isLowercase(charIndex) {
  return charIndex >= lowercaseA && charIndex <= lowercaseZ;
}

function isUppercase(charIndex) {
  return charIndex >= uppercaseA && charIndex <= uppercaseZ;
}

function isLetter(charIndex) {
  return isLowercase(charIndex) || isUppercase(charIndex);
}

function caesarCipher(string, shiftCount) {
  if (typeof string !== "string")
    throw new Error("The first argument should be a string");
  if (typeof shiftCount !== "number")
    throw new Error("The second argument should be a number");
  if (shiftCount < 0)
    throw new Error("Shift count cannot be a negative number");

  let result = "";
  for (const char of string) {
    let charIndex = char.charCodeAt(0);
    let shiftedIndex = isLetter(charIndex) ? charIndex + shiftCount : charIndex;
    if (
      (isUppercase(charIndex) && shiftedIndex > uppercaseZ) ||
      (isLowercase(charIndex) && shiftedIndex > lowercaseZ)
    )
      shiftedIndex -= 26;
    result += String.fromCharCode(shiftedIndex);
  }
  return result;
}

export default caesarCipher;
