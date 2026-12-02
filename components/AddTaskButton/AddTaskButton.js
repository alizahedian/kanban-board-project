import loadCss from "../loadcssfunction/LoadCssFunction.js"

export default function AddTaskButton(task){

    loadCss(new URL("./AddTaskButton.css", import.meta.url))

    let AddTaskButton = `<button class="add-task-button">افزودن مورد جدید</button>`

    return AddTaskButton
}