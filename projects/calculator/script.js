const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.textContent;

        if (value === "C") {
            expression = "";
            display.value = "0";
        }

        else if (value === "DEL") {
            expression = expression.slice(0, -1);
            display.value = expression || "0";
        }

        else if (value === "=") {
            try {
                if (!expression) return;

                if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
                    throw new Error("Invalid");
                }

                const result = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(result)) {
                    throw new Error("Invalid");
                }

                expression = String(result);
                display.value = expression;

            } catch {
                display.value = "Error";
                expression = "";
            }
        }

        else {
            expression += value;
            display.value = expression;
        }

    });
});