const display = document.getElementById('display');
const clearButton = document.getElementById('clear');
const backspaceButton = document.getElementById('backspace');
const equalsButton = document.getElementById('equals');
const numberButtons = document.querySelectorAll('#zero, #one, #two, #three, #four, #five, #six, #seven, #eight, #nine');
const operatorButtons = document.querySelectorAll('#add, #subtract, #multiply, #divide');
const decimalButton = document.getElementById('decimal');

let currentNumber = '';
let previousNumber = '';
let currentOperator = '';

numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        currentNumber += button.textContent;
        display.value = currentNumber;
    });
});

operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        if (currentNumber !== '') {
            previousNumber = currentNumber;
            currentNumber = '';
            currentOperator = button.textContent;
        }
    });
});

equalsButton.addEventListener('click', () => {
    if (currentNumber !== '' && previousNumber !== '') {
        const result = calculate(previousNumber, currentNumber, currentOperator);
        display.value = result;
        previousNumber = '';
        currentNumber = result.toString();
    }
});

clearButton.addEventListener('click', () => {
    display.value = '';
    previousNumber = '';
    currentNumber = '';
    currentOperator = '';
});

backspaceButton.addEventListener('click', () => {
    currentNumber = currentNumber.slice(0, -1);
    display.value = currentNumber;
});

decimalButton.addEventListener('click', () => {
    if (!currentNumber.includes('.')) {
        currentNumber += '.';
        display.value = currentNumber;
    }
});

function calculate(num1, num2, operator) {
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
    switch (operator) {
        case '+':
            return num1 + num2;
        case '-':
            return num1 - num2;
        case '*':
            return
             case '/':
            return num1 / num2;
            }
    };