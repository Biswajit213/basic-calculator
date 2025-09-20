let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let previousInput = '';

// Append value to display
function appendToDisplay(value) {
    if (display.value === 'Error') {
        clearDisplay();
    }
    
    // Prevent multiple decimal points in a number
    if (value === '.') {
        let parts = display.value.split(/[\+\-\*\/]/);
        let lastPart = parts[parts.length - 1];
        if (lastPart.includes('.')) {
            return;
        }
    }
    
    // Prevent multiple operators
    if (['+', '-', '*', '/'].includes(value)) {
        let lastChar = display.value.slice(-1);
        if (['+', '-', '*', '/'].includes(lastChar)) {
            // Replace the last operator with the new one
            display.value = display.value.slice(0, -1) + value;
            return;
        }
    }
    
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = '';
    currentInput = '';
    operator = '';
    previousInput = '';
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        // Handle division by zero
        if (display.value.includes('/0')) {
            let expression = display.value;
            // Check if it's actually division by zero (not something like 10/2)
            let divisionRegex = /\/\s*0(?!\d)/g;
            if (divisionRegex.test(expression)) {
                throw new Error('Division by zero');
            }
        }
        
        // Evaluate the expression
        let result = eval(display.value);
        
        // Handle invalid expressions
        if (result === undefined || isNaN(result) || !isFinite(result)) {
            throw new Error('Invalid expression');
        }
        
        // Round to avoid floating point precision issues
        result = Math.round(result * 100000000) / 100000000;
        
        display.value = result;
    } catch (error) {
        display.value = 'Error';
    }
}

// Handle keyboard input
document.addEventListener('keydown', function(event) {
    let key = event.key;
    
    if (key >= '0' && key <= '9' || key === '.') {
        appendToDisplay(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        appendToDisplay(key);
    } else if (key === 'Enter' || key === '=') {
        calculate();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearDisplay();
    } else if (key === 'Backspace') {
        deleteLast();
    }
});