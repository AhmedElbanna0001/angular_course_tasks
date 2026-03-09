(function () {
    function validateNumber(stringNumber, min, max) {
        if (isNaN(Number(stringNumber))) {
            return false;
        }
        else if (String(stringNumber).trim() === "") {
            return false;
        }
        else if (Number(stringNumber) < min || Number(stringNumber) > max) {
            return false;
        }
        else {
            return Number(stringNumber);
        }
    }
    function calculateResult(operand1, operand2, operator) {
        switch (operator) {
            case "+":
                return operand1 + operand2;
            case "-":
                return operand1 - operand2;
            case "*":
                return operand1 * operand2;
            default:
                return 0;
        }
    }
    function logIn(username, password, maxTries) {
        let tries = 0;
        while (tries < maxTries) {
            let enteredUsername = prompt(`Enter your Username (${tries + 1}/${maxTries}):`);
            if (enteredUsername !== username) {
                alert("Wrong username");
                tries++;
                continue;
            }
            let enteredPassword = prompt(`Enter your Password (${tries + 1}/${maxTries}):`);
            if (enteredPassword !== password) {
                alert("Wrong password");
                tries++;
                continue;
            }
            else {
                alert("Login successfull!");
                break;
            }
        }
        if (tries === 3) {
            alert("You passed the number of tries. Please, reload the page and try again.");
            return false;
        }
        else {
            return true;
        }
    }
    function startQuiz() {
        const min = 1;
        const max = 10;
        const enteredNumberOfQuestions = prompt(`Welcome to the math quiz! Enter the number of questions you want (between ${min} and ${max}).`);
        let numberOfQuestions = validateNumber(enteredNumberOfQuestions, min, max);
        let score = 0;
        if (numberOfQuestions === false) {
            alert("Wrong number of questions reload and try again.");
        }
        else {
            for (let i = 1; i <= Number(numberOfQuestions); i++) {
                const operators = ["+", "-", "*"];
                const operand1 = Math.floor(Math.random() * 20) + 1;
                const operand2 = Math.floor(Math.random() * 20) + 1;
                const operator = operators[Math.floor(Math.random() * operators.length)];
                const result = calculateResult(operand1, operand2, operator);
                const enteredResult = prompt(`What is ${operand1} ${operator} ${operand2}?`);
                if (enteredResult === String(result)) {
                    score++;
                }
            }
            alert(`Your score is ${score}/${numberOfQuestions}`);
        }
    }
    const username = "astro";
    const password = "123";
    const maxTries = 3;
    const isLoggedIn = logIn(username, password, maxTries);
    if (isLoggedIn) {
        startQuiz();
    }
})();
