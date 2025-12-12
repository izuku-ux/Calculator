let display = document.getElementById("display");

function appendSymbol(symbol) {
    display.value += symbol;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        // Replace ^ with JavaScript power operator
        expression = expression.replace(/\^/g, "**");

        // Replace mathematical functions with JS Math functions
        expression = expression.replace(/sin\(/g, "Math.sin(");
        expression = expression.replace(/cos\(/g, "Math.cos(");
        expression = expression.replace(/tan\(/g, "Math.tan(");
        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/log\(/g, "Math.log10(");

        // Replace constants
        expression = expression.replace(/pi/g, "Math.PI");
        expression = expression.replace(/e/g, "Math.E");

        display.value = eval(expression);
    } catch (error) {
        display.value = "Error";
    }
}