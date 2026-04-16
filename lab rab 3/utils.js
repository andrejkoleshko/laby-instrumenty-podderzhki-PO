function factorial(n) {
  return n <= 1 ? 1 : n * factorial(n - 1);
}

function fibonacci(n) {
  if (n < 2) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

function isPalindrome(str) {
  const s = str.toLowerCase().replace(/\s+/g, '');
  return s === s.split('').reverse().join('');
}

function reverseString(str) {
  return str.split('').reverse().join('');
}

function findMax(arr) {
  return Math.max(...arr);
}

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++)
    if (n % i === 0) return false;
  return true;
}

function sumOfDigits(n) {
  return String(n).split('').reduce((sum, d) => sum + +d, 0);
}

function toTitleCase(str) {
  return str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}

function getMode(arr) {
  const freq = {};
  arr.forEach(n => freq[n] = (freq[n] || 0) + 1);
  const max = Math.max(...Object.values(freq));
  return +Object.keys(freq).find(k => freq[k] === max);
}

function arrayChunk(arr, size) {
  const res = [];
  for (let i = 0; i < arr.length; i += size)
    res.push(arr.slice(i, i + size));
  return res;
}

function fizzBuzz(n) {
  const res = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) res.push('FizzBuzz');
    else if (i % 3 === 0) res.push('Fizz');
    else if (i % 5 === 0) res.push('Buzz');
    else res.push(String(i));
  }
  return res;
}

function simpleSearch(arr, target) {
  for (let i = 0; i < arr.length; i++)
    if (arr[i] === target) return i;
  return -1;
}

function isValidHttp(code) {
  return code >= 200 && code < 400;
}

module.exports = {
  factorial, fibonacci, isPalindrome, reverseString, findMax,
  removeDuplicates, isPrime, sumOfDigits, toTitleCase, getMode,
  arrayChunk, fizzBuzz, simpleSearch, isValidHttp
};
