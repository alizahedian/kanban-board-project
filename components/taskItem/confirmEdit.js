import toastMessageHandler from "../toastMessage/toastMessageHandler.js";
import taskItem from "./taskItem.js";

export default function confirmEdit(confirm){
    let taskItemSection = confirm.closest(".task-item-container");
    let itemsContainer = taskItemSection.parentElement;
    let dataId = taskItemSection.getAttribute("data-id");
    let task = itemsContainer.parentElement.querySelector(".title").innerText;
    let localstorageKey;
    let errorTask;

    switch (task) {
        case "وظایف":
            localstorageKey = "Kanban data | Task";
            errorTask = "وظیفه";
            break;

        case "درحال انجام":
            localstorageKey = "Kanban data | Pending";
            errorTask = "کار درحال انجام";
            break;

        case "انجام شده":
            localstorageKey = "Kanban data | Done";
            errorTask = "کار انجام شده";
            break;
    
        default:
            break;
    }

    if(taskItemSection.querySelector(".editing-titr").value.trim() == "" && taskItemSection.querySelector(".editing-text").value.trim() == ""){
        toastMessageHandler(`لطفا عنوان و شرح ${errorTask} را وارد کنید`);
        return
    }

    if(taskItemSection.querySelector(".editing-titr").value.trim() == ""){
        toastMessageHandler(`لطفا عنوان ${errorTask} را وارد کنید`);
        return
    }

    if(taskItemSection.querySelector(".editing-text").value.trim() == ""){
        toastMessageHandler(`لطفا شرح ${errorTask} را وارد کنید`);
        return
    }

    let savedData = JSON.parse(localStorage.getItem(localstorageKey));
    savedData.forEach((item, index) => {
        if(item.id == dataId){
            savedData[index].titr = taskItemSection.querySelector(".editing-titr").value;
            savedData[index].data = taskItemSection.querySelector(".editing-text").value;
            
            const newTaskHTML = taskItem(savedData[index].titr, savedData[index].data, item.id, true);
            const temp = document.createElement("section");
            temp.innerHTML = newTaskHTML.trim();
            const newTaskNode = temp.firstChild;
            
            taskItemSection.replaceWith(newTaskNode);
        }
    });

    
    localStorage.setItem(localstorageKey, JSON.stringify(savedData))
}