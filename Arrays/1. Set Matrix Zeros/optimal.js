function setMatrixZeros(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  const firstRowZero = false;
  const firstColZero = false;

  // step 1 - check if first row has zero
  for (let j = 0; j < cols; j++) {
    if (matrix[0][j] === 0) {
      firstRowZero = true;
      break;
    }
  }

  // step 2 - check if first column has zero
  for (let i = 0; i < rows; i++) {
    if (matrix[i][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // use first row/column as markers
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      if (matrix[i][j] === 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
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
