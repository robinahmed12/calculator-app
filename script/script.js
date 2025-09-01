const button = document.querySelectorAll(".number-btn");
button.forEach((button) =>
  button.addEventListener("click", () => {
    const number = button.textContent;
    const convertNumber = parseInt(number);

    const container = document.getElementById("number-container");

    let span = document.createElement("span");
    span.textContent = `${convertNumber}`;
    container.appendChild(span);
  })
);

const operatorButton = document.querySelectorAll(".btn-operator");

operatorButton.forEach((b) =>
  b.addEventListener("click", () => {
    const divider = b.textContent;
    console.log("Operator clicked:", divider);

    const container = document.getElementById("number-container");
    const span = document.createElement("span");
    span.textContent = ` ${divider} `;
    container.appendChild(span);
  })
);

// Backspace button (the red one with <i class="fas fa-backspace"></i>)
const backspaceBtn = document.querySelector(".btn-backspace");

backspaceBtn.addEventListener("click", () => {
  const container = document.getElementById("number-container");

  // Remove the last element if exists
  if (container.lastChild) {
    container.removeChild(container.lastChild);
  }
});

const equalBtn = document.getElementById("btn-equal");
equalBtn.addEventListener("click", () => {
  const container = document.getElementById("number-container");
  const resultDiv = document.getElementById("result");

  let expression = container.textContent.trim();

  expression = expression.replace(/×/g, "*").replace(/÷/g, "/");

  try {
    const result = eval(expression);
    resultDiv.textContent = result;
  } catch (error) {
    resultDiv.textContent = "Error";
  }
});

// Select the clear button (C)
const clearButton = document.getElementById("btn-clear");

clearButton.addEventListener("click", () => {
  const container = document.getElementById("number-container");
  const resultDiv = document.getElementById("result");
  container.innerHTML = ""; // clears everything inside the div
  resultDiv.innerHTML = "";
});

const signToggleButton = document.getElementById("btn-sign");
signToggleButton.addEventListener("click", () => {
  const container = document.getElementById("number-container");
  let expression = container.textContent.trim();

  // Find the last number in the expression (using regex)
  const match = expression.match(/(-?\d+)(?!.*\d)/);

  if (match) {
    const lastNumber = match[0];
    const toggled = lastNumber.startsWith("-")
      ? lastNumber.slice(1) // if negative, remove "-"
      : "-" + lastNumber; // if positive, add "-"

    // Replace only the last number with toggled version
    expression = expression.slice(0, match.index) + toggled;

    container.textContent = expression;
  }
});
