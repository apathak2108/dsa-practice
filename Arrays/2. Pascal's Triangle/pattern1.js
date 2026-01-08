// Given row and column number - print the element at that [row][col]

function NCR(n, r) {
  let res = 1;

  for (let i=0; i<r; i++) {
    res = res * (n-i);
    res = res / (i+1);
  }

  return res;
}

console.log(NCR(4,2));