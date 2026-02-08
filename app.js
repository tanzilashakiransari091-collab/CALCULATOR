// Select the input field
var input = document.querySelector("input");

// Store the first number, operator, and second number
var firstNum = "";
var secondNum = "";
var operator = "";
var isSecondNum = false;

// Add number or decimal
function add(num) {
    if (!isSecondNum) {
        firstNum += num;
        input.value = firstNum;
    } else {
        secondNum += num;
        input.value = secondNum;
    }
}

// Set operator
function setOp(op) {
    if (firstNum === "") return; // do nothing if firstNum is empty
    if (secondNum !== "") {
        // If second number already entered, calculate first
        equal();
    }
    operator = op;
    isSecondNum = true;
}

// Clear all
function clearAll() {
    firstNum = "";
    secondNum = "";
    operator = "";
    isSecondNum = false;
    input.value = "";
}

// Delete one character
function delOne() {
    if (!isSecondNum) {
        firstNum = firstNum.slice(0, -1);
        input.value = firstNum;
    } else {
        secondNum = secondNum.slice(0, -1);
        input.value = secondNum;
    }
}

// Clear current number
function clearOne() {
    if (!isSecondNum) {
        firstNum = "";
        input.value = "";
    } else {
        secondNum = "";
        input.value = "";
    }
}

// Calculate result
function equal() {
    var result;
    var num1 = parseFloat(firstNum);
    var num2 = parseFloat(secondNum);

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            alert("Cannot divide by zero");
            clearAll();
            return;
        }
        result = num1 / num2;
    } else if (operator === "%") {
        result = num1 % num2;
    } else {
        return;
    }

    input.value = result;
    // Reset for next calculation
    firstNum = result.toString();
    secondNum = "";
    operator = "";
    isSecondNum = false;
}
