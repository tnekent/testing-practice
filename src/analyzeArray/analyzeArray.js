function analyzeArray(array) {
  if (!Array.isArray(array)) throw new Error("Passed argument is not an array");
  if (array.some((el) => typeof el !== "number"))
    throw new Error("Passed argument contains non-number elements");

  let average = null;
  let min = null;
  let max = null;
  let length = array.length;

  if (array.length) {
    average = array.reduce((acc, num) => acc + num) / array.length;
    min = array.reduce((min, num) => Math.min(min, num));
    max = array.reduce((max, num) => Math.max(max, num));
  }
  return {
    average,
    min,
    max,
    length,
  };
}

export default analyzeArray;
