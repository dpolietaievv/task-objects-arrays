let salaries = {
  Cris: 150,
  Brain: 600,
  John: 300,
  Steve: 400,
  Bill: 50
};
let sum = 0;
let count = 0;

for (let name in salaries) {
  sum += salaries[name];
  count++;
}
console.log(count === 0 ? 0 : sum / count);
