function NCR(n, r) {
  let res = 1;
  for (let i=0; i<r; i++) {
    res = res * (n - i);
    res = res / (i + 1);
  }
  return res;
}

function printTriangle(N) {
  const ans = [];
  for (let i=0; i<N; i++) {
    const temp = [];
    for (let j=0; j<=i; j++) {
      temp.push(NCR(i, j));
    }
    ans.push(temp);
  }
  return ans;
}

console.log(printTriangle(5));