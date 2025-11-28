// string manipulation functions

//  1: Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

//  2: Count Characters
function countCharacters(str) {
    return str.length;
}

//  3: Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// test of string 
console.log("string functions ");
console.log(reverseString("hello"));             
console.log(countCharacters("hello"));           
console.log(capitalizeWords("je suis étudiant")); 

//  array functions 

// 4: Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5: Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6: Sum of Array
function sumArray(arr) {
    return arr.reduce((a, b) => a + b, 0);
}

// 7: Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// tests of array 
console.log("Array functions ");
let numbers = [5, 1, 8, 3];
console.log(findMax(numbers));        
console.log(findMin(numbers));        
console.log(sumArray(numbers));       
console.log(filterArray(numbers, n => n > 4));  


// MATHEMATICAL FUNCTIONS mathematical functions 

// 8: Factorial
function factorial(n) {
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// 9: Prime Number Check
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// 10:  Fibonacci Sequence
function fibonacci(n) {
    let seq = [0, 1];
    for (let i = 2; i < n; i++) {
        seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq.slice(0, n);
}


// tests math 
console.log("Math functions ");
console.log(factorial(5));          
console.log(isPrime(7));            
console.log(fibonacci(8));          

