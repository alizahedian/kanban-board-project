export default function cancelHandler(element){
    let kanbanContainer = element.closest(".kanban-container");
    let inputSection = kanbanContainer.querySelector(".task-input-container");
    let buttonSection = kanbanContainer.querySelector(".add-task-button-container");

    kanbanContainer.removeChild(inputSection);
    kanbanContainer.removeChild(buttonSection);

    if (kanbanContainer.children.length == 0) {
        let noData = `<p class="no-kanban-data">هنوز چیزی وارد نشده<span>: )</span></p>`
        kanbanContainer.insertAdjacentHTML("beforeend", noData);
    }
}