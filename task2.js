function digitSum(k) {
  if (k < 0) {
    return digitSum(-k);
  }
  if (k < 10) {
    return k;
  }
  return (k % 10) + digitSum(Math.floor(k / 10));
}
console.log(digitSum(12345));
