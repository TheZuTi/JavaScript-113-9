// Завдання 1

let styles = ["Jazz", "Blues"];        // [Jazz, Blues]
styles.push("Rock-n-Roll");            // [Jazz, Blues, Rock-n-Roll]
styles[Math.floor(styles.length / 2)] = "Classics"; // [Jazz, Classics, Rock-n-Roll]
alert(styles.shift());                 // Jazz, масив: [Classics, Rock-n-Roll]
styles.unshift("Rap", "Reggae");         // [Rap, Reggae, Classics, Rock-n-Roll]

// Завданна 2

function sumInput() {
    let numbers = [];
    
    while (true) {
        let value = prompt("Введіть число", 0);
        
        // Зупиняємось при відміні, порожньому рядку або не-числі
        if (value === "" || value === null || !isFinite(value)) break;
        
        numbers.push(+value);
    }
    
    let sum = 0;
    for (let number of numbers) {
        sum += number;
    }
    return sum;
}

alert(sumInput());

// Завдання 3

function getMaxSubSum(arr) {
    let maxSum = 0;
    let currentSum = 0;
    
    for (let item of arr) {
        currentSum += item;
        if (currentSum < 0) currentSum = 0;
        maxSum = Math.max(maxSum, currentSum);
    }
    
    return maxSum;
}

// Перевірка:
alert(getMaxSubSum([-1, 2, 3, -9]));      // 5
alert(getMaxSubSum([2, -1, 2, 3, -9]));   // 6
alert(getMaxSubSum([-1, 2, 3, -9, 11]));  // 11
alert(getMaxSubSum([-2, -1, -3, -4]));    // 0
alert(getMaxSubSum([100, -9, 2, -3, 5])); // 100