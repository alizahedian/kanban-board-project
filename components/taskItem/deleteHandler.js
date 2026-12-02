export default function deleteHandler(deleteButton){
    let taskItemSection = deleteButton.closest(".task-item-container");
    let itemsContainer = taskItemSection.parentElement;
    let task = itemsContainer.parentElement.querySelector(".title").innerText;
    let localstorageKey;
    let dataId = taskItemSection.getAttribute("data-id");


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

    let pervData = JSON.parse(localStorage.getItem(localstorageKey));
    pervData.forEach((item, index) => {
        if(item.id == dataId){
            pervData.splice(index, 1);
            itemsContainer.removeChild(taskItemSection)
        }
    });
    localStorage.setItem(localstorageKey, JSON.stringify(pervData));
    if(pervData.length == 0){
        localStorage.removeItem(localstorageKey)
    }

    if(itemsContainer.children.length == 0){
        let noData = `<p class="no-kanban-data">هنوز چیزی وارد نشده<span>: )</span></p>`
        itemsContainer.insertAdjacentHTML("beforeend", noData);
    }
}