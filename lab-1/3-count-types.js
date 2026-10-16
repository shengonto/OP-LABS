const arr = [
  true, 'hello', 5, 12, -200,
  false, 'word', 45, 'JavaScript',
  true, 0, 'KPI', false, 3.14
];

const types = {
  number: 0,
  string: 0,
  boolean: 0
};

for (const item of arr) {
  types[typeof item]++;
}

console.dir(types);
