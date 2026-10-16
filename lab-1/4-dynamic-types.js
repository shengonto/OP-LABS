const arr = [
  true, 'hello', 5, 12, -200,
  false, 'word', 45, 'JavaScript',
  true, 0, 'KPI', false, 3.14
];

const types = {};

for (const item of arr) {
  const type = typeof item;

  if (types[type] === undefined) {
    types[type] = 0;
  }

  types[type]++;
}

console.dir(types);
