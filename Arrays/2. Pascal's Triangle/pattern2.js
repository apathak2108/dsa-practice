// print the Nth row of the pascal triangle

function printNthRow(N) {
  let ans = 1;
  console.log(ans);
  for (let i = 1; i < N; i++) {
    ans = ans * (N - i);
    ans = ans / i;
    console.log(ans);
  }
}

printNthRow(6);