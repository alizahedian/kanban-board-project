import farsiNumbers from "../../tools/farsiNumbers.js";
import toastMessage from "./toastMessage.js";

let toastContainer = null;
let toast = null;

let timer = null;

let repeatCount = 0;

let state = "hidden";

export default function toastMessageHandler(message) {

    if (state === "hidden") {

        repeatCount = 1;

        document.body.insertAdjacentHTML(
            "beforeend",
            toastMessage(message, repeatCount)
        );

        toastContainer = document.querySelector("#toast-container");
        toast = document.querySelector("#toast-message");

        requestAnimationFrame(() => {

            toastContainer.classList.add("toast-show");

            state = "visible";

        });

        toastContainer.addEventListener("transitionend", () => {

            if (state !== "hiding")
                return;

            toastContainer.remove();

            toastContainer = null;
            toast = null;

            repeatCount = 0;

            state = "hidden";

        });

        startTimer();

        return;
    }

    repeatCount++;

    const text = toast.querySelector(".toast-text");
    const repeat = toast.querySelector("#toast-repeat");

    let number = repeatCount;
    let plus = "";

    if (number > 9) {

        number = 9;

        plus = "+";

    }

    text.textContent = message;

    repeat.textContent = farsiNumbers(number) + plus;

    repeat.style.display =
        repeatCount === 1 ?
        "none" :
        "block";

    if (state === "hiding") {

        toastContainer.classList.remove("toast-hide");

        toastContainer.classList.add("toast-show");

        state = "visible";

    }

    toast.classList.remove("toast-message-repeat");

    void toast.offsetWidth;

    toast.classList.add("toast-message-repeat");

    clearTimeout(timer);

    startTimer();

}

function startTimer() {

    timer = setTimeout(() => {

        if (!toastContainer)
            return;

        state = "hiding";

        toastContainer.classList.remove("toast-show");

        toastContainer.classList.add("toast-hide");

    }, 2000);

}