let display = document.querySelector(".display");
let buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {

    let value = button.getAttribute("data-value");
    let action = button.getAttribute("data-action");

    // Numbers & operators
    if (value) {
      if (display.innerText === "0") {
        display.innerText = value;
      } else {
        display.innerText += value;
      }
    }

    // Clear
    if (action === "clear") {
      display.innerText = "0";
    }

    // Delete
    if (action === "delete") {
      display.innerText = display.innerText.slice(0, -1);

      if (display.innerText === "") {
        display.innerText = "0";
      }
    }

    // Calculate
    if (action === "equals") {
      try {
        display.innerText = eval(display.innerText);
      } catch {
        display.innerText = "Error";
      }
    }

  });
});