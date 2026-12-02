import taskItem from "./taskItem.js";

export default function cancelEdit(cancelEditButton) {
    let mainContainer = cancelEditButton.closest(".item-container");
    let taskItemSection = cancelEditButton.closest(".task-item-container");
    let dataId = taskItemSection.getAttribute("data-id");
    let task = mainContainer. querySelector(".title").innerText;
    let localstorageKey;

     switch (task) {
        case "وظایف":
            localstorageKey = "Kanban data | Task";
            break;

        case "درحال انجام":
            localstorageKey = "Kanban data | Pending";
            break;

        case "انجام شده":
            localstorageKey = "Kanban data | Done";
            break;
    
        default:
            break;
    }
    let savedData = JSON.parse(localStorage.getItem(localstorageKey));
    savedData.forEach((item) => {
            if(item.id == dataId){
                const newTaskHTML = taskItem(item.titr, item.data, item.id, true);
                const temp = document.createElement("section");
                temp.innerHTML = newTaskHTML.trim();
                const newTaskNode = temp.firstChild;
                
                taskItemSection.replaceWith(newTaskNode);
            }
        });
}