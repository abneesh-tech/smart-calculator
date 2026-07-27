let display = document.getElementById("display");
    let buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            let value = button.innerText;

            if (value === "AC") {
                display.value = "";
            }

            else if (value === "DEL") {
                display.value = display.value.slice(0, -1);
            }

            else if (value === "=") {
                try {
                    let expression = display.value
                        .replace(/÷/g, "/")
                        .replace(/X/g, "*");

                    display.value = eval(expression);
                } catch {
                    display.value = "Error";
                }
            }

            else if (value === "±") {
                if (display.value) {
                    display.value = Number(display.value) * -1;
                }
            }

            else {
                display.value += value;
            }
        });
    });