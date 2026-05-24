// Завдання 1
function random(min, max) {
    return min + Math.random() * (max - min);
}

console.log(random(1, 5));
console.log(random(1, 2));
console.log(random(1.2, 3.4));

// Завдання 2
function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

console.log(isPrime(2));
console.log(isPrime(7));
console.log(isPrime(9));
console.log(isPrime(1));

// Завдання 3
function sumTo(n) {
    if (n <= 0) return 0;
    return (n * (n + 1)) / 2;
}

console.log(sumTo(5));   // 15 (1+2+3+4+5)
console.log(sumTo(100)); // 5050
console.log(sumTo(-3));  // 0