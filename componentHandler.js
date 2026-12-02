import ItemContainer from "./components/ItemContainer/ItemContainer.js";
import titleHandler from "./components/titleHandler/titleHandler.js";
import savedDataHandler from "./tools/savedDataHandler.js";

let mainStates = [{titr: "وظایف", value: "TASK"}, {titr: "درحال انجام", value: "PENDING"}, {titr: "انجام شده", value: "DONE"}]

let mainSection = document.getElementById("main-section");
document.body.insertAdjacentHTML("afterbegin", titleHandler())


for (const state of mainStates) {
    mainSection.insertAdjacentHTML("beforeend", ItemContainer(state));
}
let mainContainers = document.querySelectorAll(".item-container");
let noDatas = document.querySelectorAll(".no-kanban-data");
savedDataHandler(mainContainers, noDatas);

export default mainStates;