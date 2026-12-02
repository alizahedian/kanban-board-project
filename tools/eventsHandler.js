import taskInputHandler from "../components/TaskInput/taskInputHandler.js";
import confirmHandler from "../components/TaskInput/confirmHandler.js";
import cancelHandler from "../components/TaskInput/cancelHandler.js";
import editHandler from "../components/taskItem/editHandler.js";
import confirmEdit from "../components/taskItem/confirmEdit.js";
import cancelEdit from "../components/taskItem/cancelEdit.js";
import deleteHandler from "../components/taskItem/deleteHandler.js";
import dragHandler from "./dragFiles/dragHandler.js";
import themeButtonHandler from "../components/titleHandler/themeButtonHandler.js";

export default function eventsHandler(){
    document.addEventListener("click", (e) => {
        if(e.target.closest(".extend-item")){
            let extendItem = e.target.closest(".extend-item")
            extendItem.classList.toggle("extend-item-extended");
            extendItem.querySelector(".extend-item-span").classList.toggle("extend-item-span-extended");
            extendItem.parentElement.querySelector(".task-item-section").classList.toggle("task-item-section-show");
        }

        if(e.target.closest(".add-task-button")){
            taskInputHandler(e.target)
        }

        if(e.target.classList.contains("confirm-task-button")){
            confirmHandler(e.target)
        }

        if(e.target.classList.contains("cancel-task-button")){
            cancelHandler(e.target)
        }

        if(e.target.classList.contains("edit-option")){
            editHandler(e.target);
        }

        if(e.target.classList.contains("confirm-edit")){
            confirmEdit(e.target);
        }

        if(e.target.classList.contains("cancel-edit")){
            cancelEdit(e.target);
        }

        if(e.target.classList.contains("delete-option")){
            deleteHandler(e.target);
        }

        if(e.target.closest(".theme-button")){
            themeButtonHandler(e.target.closest(".theme-button"));
        }
    })

    document.addEventListener("keydown", (e) => {
        if(e.target.classList.contains("editing-titr") || e.target.classList.contains("editing-text")){
            if(e.key == "Enter" && !e.shiftKey){
                e.preventDefault();
                confirmEdit(e.target)
            }
        }

        if(e.target.classList.contains("task-titr-input") || e.target.classList.contains("task-data-input")){
            if(e.key == "Enter" && !e.shiftKey){
                e.preventDefault();
                confirmHandler(e.target.closest(".kanban-container").querySelector(".confirm-task-button"))
            }
        }

        if(e.type == "keydown"){
            dragHandler(e);
        }
    })

    document.addEventListener("pointerdown", (e) => {
        dragHandler(e)
    })

    document.addEventListener("pointermove", (e) => {
        dragHandler(e)
    })

    document.addEventListener("pointerup", (e) => {
        dragHandler(e)
    })

    document.addEventListener("pointerup", (e) => {
        dragHandler(e);
    });

    document.addEventListener("contextmenu", (e) => {
        dragHandler(e);
    });
}