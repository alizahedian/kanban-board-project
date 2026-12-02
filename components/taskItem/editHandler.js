import  { dataInput, editingButtons, titrInput } from "./editingInputs.js";

export default function editHandler(editButton){
    let taskItemSection = editButton.closest(".task-item-container");
    const task = editButton.closest(".item-container").querySelector(".title").innerText;
    let itemsContainer = taskItemSection.parentElement;
    let localstorageKey;
    let dataId = taskItemSection.getAttribute("data-id");
    let pervTitr;
    let pervData;

    switch (task) {
        case "وظایف":
            localstorageKey = "Kanban data | Task"
            break;

        case "درحال انجام":
            localstorageKey = "Kanban data | Pending"
            break;

        case "انجام شده":
            localstorageKey = "Kanban data | Done"
            break;
    
        default:
            break;
    }
    let savedData = JSON.parse(localStorage.getItem(localstorageKey));
    savedData.forEach((item) => {
        if(item.id == dataId){
            pervTitr = item.titr;
            pervData = item.data
        }
    });

    let titrHeight = taskItemSection.querySelector(".task-item-titr").getBoundingClientRect().height;
    let dataHeight = taskItemSection.querySelector(".task-item-text").getBoundingClientRect().height


    taskItemSection.querySelector(".task-item-titr").outerHTML = titrInput(pervTitr, titrHeight);
    taskItemSection.querySelector(".task-item-text").outerHTML = dataInput(pervData, dataHeight);
    let buttonSection = taskItemSection.querySelector(".options-handler");
    buttonSection.innerHTML = editingButtons();

    let newInput = itemsContainer.querySelector(".editing-titr");
    let newText = itemsContainer.querySelector(".editing-text");
    if(!newInput.dataset.hasListener){
        newInput.addEventListener("focus", () => {
            requestAnimationFrame(() => {
                let newInputLength = newInput.value.length;
                newInput.setSelectionRange(newInputLength, newInputLength);
            })
        })
        newInput.dataset.hasListener = true;
    }
    if(!newText.dataset.hasListener){
        newText.addEventListener("focus", () => {
            requestAnimationFrame(() => {
                let newTextLength = newText.value.length;
                newText.setSelectionRange(newTextLength, newTextLength);
            })
        })
        newText.dataset.hasListener = true;
    }
    newInput.focus();

}