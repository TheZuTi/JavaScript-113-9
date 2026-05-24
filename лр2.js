// Завдання 1
let user = {};
user.name = "Марк";
user.surname = "Сміт";
user.name = "Тарас";
delete user.name;

// Завдання 2
function isEmpty(obj) {
    for (let key in obj) {
        return false;
    }
    return true;
}

console.log(isEmpty({}));
console.log(isEmpty({ a: 1 }));

// Завдання 3
let salaries = {
    Jarik: 1000,
    Anna: 1600,
    Miko: 1300
};

let sum = 0;
for (let key in salaries) {
    sum += salaries[key];
}
console.log(sum);

// Завдання 4
function multiplyNumeric(obj) {
    for (let key in obj) {
        if (typeof obj[key] === "number") {
            obj[key] *= 2;
        }
    }
}

let menu = { width: 200, height: 300, title: "My menu" };
multiplyNumeric(menu);
console.log(menu);