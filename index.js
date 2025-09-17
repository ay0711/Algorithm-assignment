
// 1. PDC NID Checker
function checkPdcNid() {
    const num = parseInt(document.getElementById('numberInput').value);
    let result = '';
    if (isNaN(num) || num < 1 || num > 100) {
        result = 'Please enter a valid number between 1 and 100.';
    } else if (num % 3 === 0 && num % 5 === 0) {
        result = num + ' is PDC NID';
    } else if (num % 3 === 0) {
        result = num + ' is PDC';
    } else if (num % 5 === 0) {
        result = num + ' is NID';
    } else {
        result = num + ' is neither PDC nor NID';
    }
    document.getElementById('result').textContent = result;
}

// 2. Factorial Calculator
function factorial(n) {
    if (n < 0) return 'Input must be a non-negative integer.';
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
}
function showFactorial() {
    const n = parseInt(document.getElementById('factorialInput').value);
    let output = '';
    if (isNaN(n) || n < 0) {
        output = 'Please enter a valid non-negative integer.';
    } else {
        output = `Factorial(${n}) = ${factorial(n)}`;
    }
    document.getElementById('factorialResult').textContent = output;
}

// 3. Sum Factorial Calculator
function sumFactorial(n) {
    if (n < 0) return 'Input must be a non-negative integer.';
    let sum = 0;
    for (let i = 1; i <= n; i++) sum += i;
    return sum;
}
function showSumFactorial() {
    const n = parseInt(document.getElementById('sumFactorialInput').value);
    let output = '';
    if (isNaN(n) || n < 0) {
        output = 'Please enter a valid non-negative integer.';
    } else {
        output = `Sum Factorial(${n}) = ${sumFactorial(n)}`;
    }
    document.getElementById('sumFactorialResult').textContent = output;
}

// 4. Arrange Noodles in Cartons
function showArrangeNoodles() {
    const x = parseInt(document.getElementById('cartonInput').value);
    const y = parseInt(document.getElementById('noodleInput').value);
    let output = '';
    if (isNaN(x) || isNaN(y) || x < 1 || y < 1) {
        output = 'Please enter valid positive integers for cartons and noodles.';
        document.getElementById('arrangeNoodlesResult').innerHTML = output;
        return;
    }
    let lines = [];
    for (let carton = 1; carton <= x; carton++) {
        for (let noodle = 1; noodle <= y; noodle++) {
            lines.push(`<li>Carton ${carton} - noodle ${noodle}</li>`);
        }
    }
    output = `<ul style='margin:0; padding-left:1.5em;'>${lines.join('')}</ul>`;
    document.getElementById('arrangeNoodlesResult').innerHTML = output;
}

// 5. Palindrome Checker
function isPalindrome(word) {
    if (!word) return 'Please enter a word.';
    const normalized = word.toLowerCase();
    const reversed = normalized.split('').reverse().join('');
    return normalized === reversed ? 'it is a palindrome' : 'it is not a palindrome';
}
function showPalindrome() {
    const word = document.getElementById('palindromeInput').value.trim();
    let result = !word ? 'Please enter a word.' : isPalindrome(word);
    document.getElementById('palindromeResult').textContent = result;
}

// 6. Grade Evaluator
function evaluateGrade(score) {
    if (score >= 97 && score <= 100) return "A+";
    if (score >= 93 && score <= 96) return "A";
    if (score >= 90 && score <= 92) return "A-";
    if (score >= 87 && score <= 89) return "B+";
    if (score >= 83 && score <= 86) return "B";
    if (score >= 80 && score <= 82) return "B-";
    if (score >= 77 && score <= 79) return "C+";
    if (score >= 73 && score <= 76) return "C";
    if (score >= 70 && score <= 72) return "C-";
    if (score >= 67 && score <= 69) return "D+";
    if (score >= 63 && score <= 66) return "D";
    if (score >= 60 && score <= 62) return "D-";
    if (score >= 0 && score <= 59) return "F";
    return "Invalid score";
}
function showGrade() {
    const score = parseInt(document.getElementById('gradeInput').value);
    let result = '';
    if (isNaN(score) || score < 0 || score > 100) {
        result = 'Please enter a valid score between 0 and 100.';
    } else {
        result = `Grade: ${evaluateGrade(score)}`;
    }
    document.getElementById('gradeResult').textContent = result;
}

// 7. Array Statistics
function arrayStats(arr) {
    if (!arr.length) return null;
    let min = Math.min(...arr);
    let max = Math.max(...arr);
    let sum = arr.reduce((a, b) => a + b, 0);
    let avg = sum / arr.length;
    return { min, max, sum, avg };
}
function showArrayStats() {
    const input = document.getElementById('arrayInput').value;
    let arr = input.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));
    let resultDiv = document.getElementById('arrayStatsResult');
    if (!arr.length) {
        resultDiv.textContent = 'Please enter a valid list of numbers.';
        return;
    }
    let stats = arrayStats(arr);
    resultDiv.innerHTML =
        `<ul style='margin:0; padding-left:1.5em;'>` +
        `<li>Minimum: ${stats.min}</li>` +
        `<li>Maximum: ${stats.max}</li>` +
        `<li>Sum: ${stats.sum}</li>` +
        `<li>Average: ${stats.avg.toFixed(3)}</li>` +
        `</ul>`;
}

// 8. Hilda's World Record: Days and Meals
function showCheckDays() {
    const x = parseInt(document.getElementById('daysInput').value);
    const y = parseInt(document.getElementById('mealsInput').value);
    let output = '';
    if (isNaN(x) || isNaN(y) || x < 1 || y < 1) {
        output = 'Please enter valid positive integers for days and meals.';
        document.getElementById('checkDaysResult').innerHTML = output;
        return;
    }
    let lines = [];
    for (let day = 1; day <= x; day++) {
        for (let meal = 1; meal <= y; meal++) {
            lines.push(`<li>Day ${day} Meal ${meal}</li>`);
        }
    }
    output = `<ul style='margin:0; padding-left:1.5em;'>${lines.join('')}</ul>`;
    document.getElementById('checkDaysResult').innerHTML = output;
}

// 9. Hilda's Unique Meal Cooking
let mealsList = [];
function addMeal(meal, mealList) {
    if (!meal) return 'Please enter a meal name.';
    if (mealList.map(m => m.toLowerCase()).includes(meal.toLowerCase())) {
        return 'habaaaaaaaa!!!, you won kill me';
    }
    mealList.push(meal);
    return `${meal} cooked successfully`;
}

function showAddMeal() {
    const meal = document.getElementById('mealInput').value.trim();
    let result = addMeal(meal, mealsList);
    document.getElementById('mealResult').innerHTML =
        result + '<br>Current meals: <ul style="margin:0; padding-left:1.5em;">' +
        mealsList.map(m => `<li>${m}</li>`).join('') + '</ul>';
    document.getElementById('mealInput').value = '';
}
