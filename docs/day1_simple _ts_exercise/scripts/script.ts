(function () {
  function validateNumber(
    stringNumber: string | null,
    min: number,
    max: number,
  ): boolean | number {
    if (isNaN(Number(stringNumber))) {
      return false;
    } else if (String(stringNumber).trim() === "") {
      return false;
    } else if (Number(stringNumber) < min || Number(stringNumber) > max) {
      return false;
    } else {
      return Number(stringNumber);
    }
  }

  function calculateResult(
    operand1: number,
    operand2: number,
    operator: string,
  ): number {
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
  function logIn(
    username: string,
    password: string,
    maxTries: number,
  ): boolean {
    let tries: number = 0;
    while (tries < maxTries) {
      let enteredUsername: string | null = prompt(
        `Enter your Username (${tries + 1}/${maxTries}):`,
      );
      if (enteredUsername !== username) {
        alert("Wrong username");
        tries++;
        continue;
      }
      let enteredPassword: string | null = prompt(
        `Enter your Password (${tries + 1}/${maxTries}):`,
      );
      if (enteredPassword !== password) {
        alert("Wrong password");

        tries++;
        continue;
      } else {
        alert("Login successfull!");
        break;
      }
    }
    if (tries === 3) {
      alert(
        "You passed the number of tries. Please, reload the page and try again.",
      );
      return false;
    } else {
      return true;
    }
  }

  function startQuiz(): void {
    const min: number = 1;
    const max: number = 10;
    const enteredNumberOfQuestions: string | null = prompt(
      `Welcome to the math quiz! Enter the number of questions you want (between ${min} and ${max}).`,
    );
    let numberOfQuestions: boolean | number = validateNumber(
      enteredNumberOfQuestions,
      min,
      max,
    );
    let score: number = 0;

    if (numberOfQuestions === false) {
      alert("Wrong number of questions reload and try again.");
    } else {
      for (let i: number = 1; i <= Number(numberOfQuestions); i++) {
        const operators: string[] = ["+", "-", "*"];
        const operand1: number = Math.floor(Math.random() * 20) + 1;
        const operand2: number = Math.floor(Math.random() * 20) + 1;
        const operator: string =
          operators[Math.floor(Math.random() * operators.length)];
        const result: number = calculateResult(operand1, operand2, operator);
        const enteredResult: string | null = prompt(
          `What is ${operand1} ${operator} ${operand2}?`,
        );
        if (enteredResult === String(result)) {
          score++;
        }
      }
      alert(`Your score is ${score}/${numberOfQuestions}`);
    }
  }

  const username: string = "astro";
  const password: string = "123";
  const maxTries: number = 3;

  const isLoggedIn: boolean = logIn(username, password, maxTries);

  if (isLoggedIn) {
    startQuiz();
  }
})();
