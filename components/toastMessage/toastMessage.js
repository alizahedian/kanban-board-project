import farsiNumbers from "../../tools/farsiNumbers.js";

export default function toastMessage(message, number) {

    let plus = "";

    if (number > 9) {
        number = 9;
        plus = "+";
    }

    return `<section id="toast-container">
        <p id="toast-message">
            <span class="toast-text">${message}</span>

            <span
                id="toast-repeat"
                ${number === 1 ? 'style="display:none"' : ""}
            >
                ${farsiNumbers(number)}${plus}
            </span>
        </p>
    </section>`
    ;
}