// Завданная 1

function unique(arr) {
    return Array.from(new Set(arr));
}

// Або коротший варіант:
// let unique = arr => [...new Set(arr)];

let strings = ["Привіт", "Привіт", "Світ", "Привіт", "Світ", "Привіт", "Привіт", "Світ"];
alert(unique(strings)); // ["Привіт", "Світ"]

// Завдання 2

function aclean(arr) {
    let map = new Map();
    
    for (let word of arr) {
        let sorted = word.toLowerCase().split('').sort().join('');
        map.set(sorted, word); // залишаємо останнє слово з групи анаграм
    }
    
    return Array.from(map.values());
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];
alert(aclean(arr)); // ["PAN", "hectares", "era"]

// Завданная 3

function countElements(arr) {
    let map = new Map();
    
    for (let item of arr) {
        let count = map.get(item) || 0;
        map.set(item, count + 1);
    }
    
    return map;
}

// Приклад:
let result = countElements([1, 2, 3, 5, 2, 8, 9, 1]);
alert(result.get(1)); // 2
alert(result.get(2)); // 2
alert(result.get(5)); // 1

// Завданная 4

function isUnique(arr) {
    return new Set(arr).size === arr.length;
}

// Перевірка:
alert(isUnique([1, 2, 3, 4, 5])); // true
alert(isUnique([1, 2, 3, 3, 4, 5])); // false