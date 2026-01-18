function capitalize(string) {
  if (typeof string !== "string") {
    throw new Error("Expected a string argument");
  } else if (string === "") {
    return "";
  }
  return string[0].toUpperCase() + string.slice(1);
}

export default capitalize;
