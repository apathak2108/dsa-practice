function setMatrixZeros(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  const zeroRows = Array.from({ length: rows }).fill(false);
  const zeroCols = Array.from({ length: cols }).fill(false);

  // find which rows and cols should be marked zero
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (matrix[i][j] === 0) {
        zeroRows[i] = true;
        zeroCols[j] = true;
      }
    }
  }

  // set cells to 0 according to marks
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (zeroRows[i] || zeroCols[j]) {
        matrix[i][j] = 0;
      }
    }
  }
}

const matrix = [
  [1, 1, 1, 1],
  [1, 0, 1, 1],
  [1, 1, 0, 1],
  [1, 0, 0, 1],
];

setMatrixZeros(matrix);

console.log(matrix);