const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => b === 0 ? "NOPE!" : a / b;

let firstNumber = "";
let secondNumber = "";
let currentOperator = null;
let shouldResetDisplay = false;

const display = document.getElementById('display');


function operate(operator, a, b) {
    a = parseFloat(a);
    b = parseFloat(b);
    switch (operator) {
        case '+': return add(a, b);
        case '-': return subtract(a, b);
        case '*': return multiply(a, b);
        case '/': return divide(a, b);
        default: return null;
    }
}

function updateDisplay(value) {
    if (typeof value === 'number') {
        value = Math.round(value * 1000) / 1000;
    }
    display.textContent = value;
}

// --- Event Listeners ---
document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => {
        if (display.textContent === '0' || shouldResetDisplay) {
            display.textContent = "";
            shouldResetDisplay = false;
        }
        // Extra Credit: Decimal check
        if (button.value === "." && display.textContent.includes(".")) return;
        
        display.textContent += button.value;
    });
});

document.querySelectorAll('.operator').forEach(button => {
    button.addEventListener('click', () => {
        if (currentOperator !== null) evaluate();
        firstNumber = display.textContent;
        currentOperator = button.value;
        shouldResetDisplay = true;
    });
});

document.getElementById('equals').addEventListener('click', evaluate);

function evaluate() {
    if (currentOperator === null || shouldResetDisplay) return;
    secondNumber = display.textContent;
    let result = operate(currentOperator, firstNumber, secondNumber);
    updateDisplay(result);
    firstNumber = result;
    currentOperator = null;
    shouldResetDisplay = true;
}

document.getElementById('clear').addEventListener('click', () => {
    firstNumber = "";
    secondNumber = "";
    currentOperator = null;
    display.textContent = "0";
});