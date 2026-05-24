// Завдання 1
function ucFirst(str) {
    if (!str) return str;
    return str[0].toUpperCase() + str.slice(1);
}

alert(ucFirst("вася"));

// Завдання 2

function checkSpam(str) {
    let lowerStr = str.toLowerCase();
    return lowerStr.includes('росі') || lowerStr.includes('xxx');
}

alert(checkSpam('buy ViAgRA now'));      // true
alert(checkSpam('free xxxxx'));          // true
alert(checkSpam("innocent rabbit"));     // false

//Завдання 3

function truncate(str, maxlength) {
    if (str.length > maxlength) {
        return str.slice(0, maxlength - 3) + '...';
    }
    return str;
}

alert(truncate("Ось що мені хотілося б сказати на цю тему:", 20));

// Завданная 4

function strikeStr(str) {
    let words = str.split(' ');
    let result = [];
    
    for (let i = 0; i < words.length; i += 3) {
        result.push(words.slice(i, i + 3).join(' '));
    }
    
    return result.join('\n');
}

// Приклад:
alert(strikeStr("один два три чотири п'ять шість сім"));