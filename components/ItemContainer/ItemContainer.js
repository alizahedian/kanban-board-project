import AddTaskButton from "../AddTaskButton/AddTaskButton.js"
import loadCss from "../loadcssfunction/LoadCssFunction.js"

export default function ItemContainer(state){

    loadCss(new URL("./ItemContainer.css", import.meta.url))

    let ItemContainer = 
        `<section class="item-container ${state.value}">
            <section class="title">
                <p>
                    ${state.titr}
                </p>
            </section>
            <section class="kanban-container">
                <p class="no-kanban-data">هنوز چیزی وارد نشده<span>: )</span></p>
            </section>
            ${AddTaskButton()}
        </section>`

    return ItemContainer
}