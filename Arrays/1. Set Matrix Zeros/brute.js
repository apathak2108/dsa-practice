// Algo-
// 1. traverse the matrix
// 2. if found 0, make its entire row and column elements' as -1
// 3. again traverse and make all the -1s to 0s

function setMatrixZeros(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;

  for (let i=0; i<rows; i++) {
    for (let j=0; j<cols; j++) {
      if (matrix[i][j] == 0) {
        // mark the entire row as -1 except 0s
        for (let c=0; c<cols; c++) {
          if (matrix[i][c] !== 0) matrix[i][c] = -1;
        }
        // mark the entire column as -1 except 0s
        for (let r=0; r<rows; r++) {
          if (matrix[r][j] !== 0) matrix[r][j] = -1;
        }
      }
    }
  }
  for (let i=0; i<rows; i++) {
    for (let j=0; j<cols; j++) {
      if (matrix[i][j] == -1) matrix[i][j] = 0;
    }
  }
}

const matrix = [[1,1,1],[1,0,1],[1,1,1]];
setMatrixZeros(matrix);
console.log(matrix);