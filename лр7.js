// Завдання 1

function sumSalaries(salaries) {
    let sum = 0;
    for (let salary of Object.values(salaries)) {
        sum += salary;
    }
    return sum;
}

// Або через reduce:
// let sumSalaries = salaries => Object.values(salaries).reduce((a, b) => a + b, 0);

let salaries = {
    "John": 100,
    "Pete": 300,
    "Mary": 250
};

alert(sumSalaries(salaries)); // 650

// Завданная 2

function count(obj) {
    return Object.keys(obj).length;
}

// Або:
// let count = obj => Object.keys(obj).length;

let user = {
    name: 'John',
    age: 30
};

alert(count(user)); // 2

// Завданная 3

let user = {
    name: "John",
    years: 30
};

// Деструктуризація:
let { name, years: age, isAdmin = false } = user;

alert(name);      // John
alert(age);       // 30
alert(isAdmin);   // false