const utils = require('./utils');

test('factorial(5) = 120', () => expect(utils.factorial(5)).toBe(120));
test('fibonacci(7) = 13', () => expect(utils.fibonacci(7)).toBe(13));
test('"А роза упала на лапу Азора" — палиндром', () => expect(utils.isPalindrome("А роза упала на лапу Азора")).toBe(true));
test('reverseString("abc") = "cba"', () => expect(utils.reverseString("abc")).toBe("cba"));
test('findMax([1,5,3]) = 5', () => expect(utils.findMax([1,5,3])).toBe(5));
test('removeDuplicates([1,1,2]) = [1,2]', () => expect(utils.removeDuplicates([1,1,2])).toEqual([1,2]));
test('isPrime(7) = true', () => expect(utils.isPrime(7)).toBe(true));
test('sumOfDigits(123) = 6', () => expect(utils.sumOfDigits(123)).toBe(6));
test('toTitleCase("hello world") = "Hello World"', () => expect(utils.toTitleCase("hello world")).toBe("Hello World"));
test('getMode([1,2,2,3]) = 2', () => expect(utils.getMode([1,2,2,3])).toBe(2));
test('arrayChunk([1,2,3,4],2) = [[1,2],[3,4]]', () => expect(utils.arrayChunk([1,2,3,4],2)).toEqual([[1,2],[3,4]]));
test('fizzBuzz(5) = ["1","2","Fizz","4","Buzz"]', () => expect(utils.fizzBuzz(5)).toEqual(["1","2","Fizz","4","Buzz"]));
test('simpleSearch([1,2,3],2) = 1', () => expect(utils.simpleSearch([1,2,3],2)).toBe(1));
test('isValidHttp(302) = true', () => expect(utils.isValidHttp(302)).toBe(true));
