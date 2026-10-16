'use strict';

const fn = () => {
  const user1 = {
    name: 'Daniil'
  };

  let user2 = {
    name: 'Alex'
  };

  user1.name = 'Max';
  user2.name = 'John';

  user2 = {
    name: 'Marcus'
  };

  console.log(user1.name);
  console.log(user2.name);
};

module.exports = { fn };
