let display = document.getElementById('display');
let currentValue = '0';
let previousValue = '';
let operator = null;

// Image Upload Handler
document.getElementById('heroContainer').addEventListener('click', function() {
    document.getElementById('imageInput').click();
});

document.getElementById('imageInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.getElementById('heroImage').src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

// Calculator Functions
function appendNumber(num) {
    if (currentValue === '0' && num !== '.') {
        currentValue = num;
    } else if (num === '.' && currentValue.includes('.')) {
        return;
    } else {
        currentValue += num;
    }
    updateDisplay();
}

function appendOperator(op) {
    if (currentValue === '') return;
    previousValue = currentValue;
    operator = op;
    currentValue = '';
}

function calculate() {
    if (operator === null || currentValue === '') return;
    
    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch(operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }

    currentValue = result.toString();
    operator = null;
    previousValue = '';
    updateDisplay();
}

function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    updateDisplay();
}

function backspace() {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentValue;
}

// Initialize
updateDisplay();