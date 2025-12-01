let value = "";
let result = "";
let equal = "";

let display = document.querySelector(".display");
display.innerText = 0;

const buttons = document.querySelectorAll(".button");
buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    if (event.target.innerText === "+") {
      value += display.innerText += "+";
      display.innerText = 0;
    } else if (event.target.innerText === "-") {
      value += display.innerText += "-";
      display.innerText = 0;
    } else if (event.target.innerText === "/") {
      value += display.innerText += "/";
      display.innerText = 0;
    } else if (event.target.innerText === "*") {
      value += display.innerText += "*";
      display.innerText = 0;
    } else if (event.target.innerText === "=") {
      value += display.textContent;
      result = eval(value);
      display.textContent = result;
      value = "";
    } else if (event.target.innerText === "C") {
      value = "";
      display.textContent = 0;
    } else if (event.target.innerText === "0") {
      if (display.textContent !== "0") {
        display.textContent += 0;
      }
    } else if (event.target.innerText === "1") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 1;
      } else {
        display.textContent += 1;
      }
    } else if (event.target.innerText === "2") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 2;
      } else {
        display.textContent += 2;
      }
    } else if (event.target.innerText === "3") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 3;
      } else {
        display.textContent += 3;
      }
    } else if (event.target.innerText === "4") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 4;
      } else {
        display.textContent += 4;
      }
    } else if (event.target.innerText === "5") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 5;
      } else {
        display.textContent += 5;
      }
    } else if (event.target.innerText === "6") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 6;
      } else {
        display.textContent += 6;
      }
    } else if (event.target.innerText === "7") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 7;
      } else {
        display.textContent += 7;
      }
    } else if (event.target.innerText === "8") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 8;
      } else {
        display.textContent += 8;
      }
    } else if (event.target.innerText === "9") {
      if (display.textContent === "0" || value === "") {
        display.textContent = 9;
      } else {
        display.textContent += 9;
      }
    }
  });
});

const str = "123*456";
const results = str.match(/[+\-*/%].*/)[0];

console.log(results);

