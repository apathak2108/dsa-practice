var setZeroes = function(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  let firstRowZero = false;
  let firstColZero = false;

  // step 1 - check if first row has zero
  for (let j=0; j<cols; j++) {
    if (matrix[0][j] === 0) {
      firstRowZero = true;
      break;
    }
  }

  // step 2 - check if first column has zero
  for (let i=0; i<rows; i++) {
    if (matrix[i][0] === 0) {
      firstColZero = true;
      break;
    }
  }

  // step 3 - use first row/column as markers
  for (let i=1; i<rows; i++) {
    for (let j=1; j<cols; j++) {
      if (matrix[i][j] == 0) {
        matrix[i][0] = 0;
        matrix[0][j] = 0;
      }
    }
  }

  // step 4 - set cells to 0 based on markers
  for (let i=1; i<rows; i++) {
    for (let j=1; j<cols; j++) {
      if (matrix[i][0] == 0 || matrix[0][j] == 0) {
        matrix[i][j] = 0;
      }
    }
  }

  // step 5 - set first row/column to 0 if needed
  if (firstRowZero) {
    for (let j=0; j<cols; j++) {
      matrix[0][j] = 0;
    }
  }
  if (firstColZero) {
    for (let i=0; i<rows; i++) {
      matrix[i][0] = 0;
    }
  }
}