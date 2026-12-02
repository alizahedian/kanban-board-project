import loadCss from "../loadcssfunction/LoadCssFunction.js";

export default function TaskInput(action, data){

    loadCss(new URL("./TaskInput.css", import.meta.url))

    let TaskInput = 
        `<section class="task-input-container ${action}-action">
            <p>عنوان</p>
            <input value="${!data? "" : data.titr}" type="text" placeholder="لطفا عنوان را وارد کنید" class="task-titr-input" />
            <p>شرح</p>
            <textarea class="task-data-input" placeholder="لطفا شرح را وارد کنید">${!data? "" : data.data}</textarea>
        </section>
        <section class="add-task-button-container">
            <button class="confirm-task-button">&#x2713</button>
            <button class="cancel-task-button">X</button>
        </section>`

    return TaskInput
}