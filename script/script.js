const button = document.querySelectorAll(".btn");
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
