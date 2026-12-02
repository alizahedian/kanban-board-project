import toastMessageHandler from "../toastMessage/toastMessageHandler.js";
import taskItem from "../taskItem/taskItem.js";

export default function confirmHandler(element) {
    let kanbanContainer = element.closest(".kanban-container");
    let inputSection = kanbanContainer.querySelector(".task-input-container");
    let buttonSection = kanbanContainer.querySelector(".add-task-button-container");
    let state = kanbanContainer.parentElement.querySelector(".title").innerText;

    let titr = inputSection.querySelector(".task-titr-input");
    let data = inputSection.querySelector(".task-data-input");

    if (!titr.dataset.listenerAdded) {
        titr.addEventListener("focus", (e) => {
            if (e.target == titr) {
                titr.classList.remove("task-titr-error");
            }
        })
        titr.dataset.listenerAdded = true;
    }

    if (!data.dataset.listenerAdded) {
        data.addEventListener("focus", (e) => {
            if (e.target == data) {
                data.classList.remove("task-data-error");
            }
        })
        data.dataset.listenerAdded = true;
    }

    if (titr.value.trim() == "" || data.value.trim() == "") {
        let emptyInput;
        if (titr.value.trim() == "") {
            emptyInput = "عنوان"
            titr.classList.add("task-titr-error");
        }

        if (data.value.trim() == "") {
            emptyInput = "شرح"
            data.classList.add("task-data-error");
        }

        if (titr.value.trim() == "" && data.value.trim() == "") {
            emptyInput = "عنوان و شرح"
        }

        let emptyState;

        switch (state) {
            case "وظایف":
                emptyState = "وظیفه";
                break;

            case "درحال انجام":
                emptyState = "کار درحال انجام";
                break;

            case "انجام شده":
                emptyState = "کار انجام شده";
                break;

            default:
                break;
        }

        toastMessageHandler(`لطفا ${emptyInput} ${emptyState} را وارد کنید`);

        return
    }

    if (inputSection.classList.contains("ADD-action")) {
        kanbanContainer.removeChild(inputSection);
        kanbanContainer.removeChild(buttonSection);

        let engState;
        switch (state) {
            case "وظایف":
                engState = "Task";
                break;

            case "درحال انجام":
                engState = "Pending";
                break;

            case "انجام شده":
                engState = "Done";
                break;

            default:
                break;
        }
        const newTask = {
            id: crypto.randomUUID(),
            titr: titr.value.trim(),
            data: data.value.trim(),
        };

        const savedData = JSON.parse(localStorage.getItem(`Kanban data | ${engState}`)) || [];
        const dataArray = [...savedData, newTask];

        const emptyMsg = kanbanContainer.querySelector('.no-kanban-data');
        if (emptyMsg) emptyMsg.style.display = 'none';

        kanbanContainer.insertAdjacentHTML("beforeend", taskItem(newTask.titr, newTask.data, newTask.id));

        const newCard = kanbanContainer.querySelector(`[data-id="${newTask.id}"]`);
        if (newCard) {
            newCard.classList.add('just-added');
            newCard.addEventListener('animationend', () => {
                newCard.classList.remove('just-added');
            }, { once: true });
        }

        localStorage.setItem(`Kanban data | ${engState}`, JSON.stringify(dataArray))
    }
}