'use strict';

const phonebook = {
  'Marcus Aurelius': '+380445554433',
  Daniil: '+380501234567',
  Alex: '+380671112233'
};

const findPhoneByName = (name) => phonebook[name];

module.exports = { phonebook, findPhoneByName };
