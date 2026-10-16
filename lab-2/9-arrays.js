'use strict';

const phonebook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Daniil', phone: '+380501234567' },
  { name: 'Alex', phone: '+380671112233' }
];

const findPhoneByName = (name) => {
  for (let i = 0; i < phonebook.length; i++) {
    if (phonebook[i].name === name) {
      return phonebook[i].phone;
    }
  }
  return undefined;
};

module.exports = { phonebook, findPhoneByName };
