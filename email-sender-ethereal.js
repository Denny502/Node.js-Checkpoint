// password-generator.js
const generator = require('generate-password');

function generatePassword(options = {}) {
  const pwd = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
    ...options
  });
  return pwd;
}

console.log('Generated password:', generatePassword());
