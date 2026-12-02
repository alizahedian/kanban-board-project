import TaskInput from "./TaskInput.js"

export default function taskInputHandler(event) {

    let kanbanContainer = event.parentElement.querySelector(".kanban-container");
    let noKanbanData = kanbanContainer.querySelector(".no-kanban-data");
    let addingTaskInput = kanbanContainer.querySelector(".task-input-container");


    if (addingTaskInput != null) {
        kanbanContainer.querySelector(".task-titr-input").focus({ preventScroll: true });
        kanbanContainer.scrollTo({
            top: kanbanContainer.scrollHeight,
            behavior: "smooth"
        });
        return
    }

    if (noKanbanData) {
        kanbanContainer.removeChild(noKanbanData)
    }



    kanbanContainer.insertAdjacentHTML("beforeend", TaskInput("ADD"));
    kanbanContainer.querySelector(".task-titr-input").focus({ preventScroll: true });
    kanbanContainer.scrollTo({
        top: kanbanContainer.scrollHeight,
        behavior: "smooth"
    });
}