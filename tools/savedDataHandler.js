import taskItem from "../components/taskItem/taskItem.js";

export default function savedDataHandler(containers, noData){
    let taskData = JSON.parse(localStorage.getItem("Kanban data | Task"));
    let pendingData = JSON.parse(localStorage.getItem("Kanban data | Pending"));
    let doneData = JSON.parse(localStorage.getItem("Kanban data | Done"));

    if(!taskData && !pendingData && !doneData) return;

    if(taskData){
        let kanbanContainer = containers[0].querySelector(".kanban-container");
        kanbanContainer.removeChild(noData[0]);
        for(let task of taskData){
            kanbanContainer.insertAdjacentHTML("beforeend", taskItem(task.titr, task.data, task.id));
        }
    }

    if(pendingData){
        let kanbanContainer = containers[1].querySelector(".kanban-container");
        kanbanContainer.removeChild(noData[1]);
        for(let pending of pendingData){
            kanbanContainer.insertAdjacentHTML("beforeend", taskItem(pending.titr, pending.data, pending.id));
        }
    }

    if(doneData){
        let kanbanContainer = containers[2].querySelector(".kanban-container");
        kanbanContainer.removeChild(noData[2]);
        for(let done of doneData){
            kanbanContainer.insertAdjacentHTML("beforeend", taskItem(done.titr, done.data, done.id));
        }
    }
}