import loadCss from "../loadcssfunction/LoadCssFunction.js";

export default function taskItem(titr, data, id , extendStatus){
    loadCss(new URL("./taskItem.css", import.meta.url))

    let TaskItem = `<section class="task-item-container" data-id="${id}">
        <p class="drag-area">
            <svg xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2v20"/>
                <path d="M2 12h20"/>
                <path d="m9 5 3-3 3 3"/>
                <path d="m9 19 3 3 3-3"/>
                <path d="m5 9-3 3 3 3"/>
                <path d="m19 9 3 3-3 3"/>
            </svg>
        </p>
        <h2 class="task-item-titr">${titr}</h2>
        <section class = "task-item-section ${extendStatus? "task-item-section-show" : ""}">
            <section class="task-item-text-container">
                <p class="task-item-text">${data}</p>
                <section class="options-handler">
                    <p class="edit-option" draggable="false"><span>&#x270f</span></p>
                    <p class="delete-option" draggable="false">&#128465</p>
                </section>
            </section>
        </section>
        <p class="extend-item"><span class="extend-item-span ${extendStatus? "extend-item-span-extended" : ""}">&#187</span></p>
    </section>`

    return TaskItem;
}