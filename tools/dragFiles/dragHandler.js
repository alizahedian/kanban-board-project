import { flipAnimate, flipCapture } from "./flipFiles.js";

const dragState = {
    pending: false,
    active: false,
    card: null,
    dragArea: null,
    pointerId: null,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    boundingRect: null,
    placeHolder: null,
    lastContainer: null,
    lastIndex: null,
    sourceContainer: null,
    sourceContainer: null,
    nextSibling: null,
    lastX: 0,
    lastY: 0,
    autoScrollRAF: null,
}

export default function dragHandler(event) {
    if (event.type == "pointerdown") {
        const dragArea = event.target.closest(".drag-area")
        if (!dragArea) return

        const card = dragArea.closest(".task-item-container")
        if (!card) return

        const boundingRect = card.getBoundingClientRect()
        dragState.pending = true;
        dragState.card = card;
        dragState.dragArea = dragArea;
        dragState.pointerId = event.pointerId;
        dragState.startX = event.clientX;
        dragState.startY = event.clientY;
        dragState.offsetX = event.clientX - boundingRect.left;
        dragState.offsetY = event.clientY - boundingRect.top;
        dragState.boundingRect = boundingRect;
        dragState.sourceContainer = card.closest(".kanban-container");
        dragState.nextSibling = card.nextElementSibling;
    }

    if (event.type == "pointermove") {
        dragState.lastX = event.clientX;
        dragState.lastY = event.clientY;
        if (!dragState.pending && !dragState.active) return
        if (event.pointerId != dragState.pointerId) return
        if (dragState.pending && !dragState.active) {
            const distanceX = event.clientX - dragState.startX;
            const distanceY = event.clientY - dragState.startY;
            const distance = Math.hypot(distanceX, distanceY);

            if (distance >= 5) {
                startDrag(event);
            }
        }

        if (dragState.active) {
            moveDrag(event);
        }
    }

    if (event.type == "pointerup" || event.type == "pointercancel") {
        if (!dragState.active && !dragState.pending) return; 

        if (event.pointerId != dragState.pointerId) return

        if (dragState.active) endDrag();

        dragState.pending = false;
        dragState.active = false;
        dragState.card = null;
        dragState.dragArea = null;
        dragState.pointerId = null;
    }

    if (event.type == "contextmenu") {
        if (dragState.active) {
            event.preventDefault();
            if (dragState.active) endDrag();
            dragState.pending = false;
            dragState.active = false;
            dragState.card = null;
            dragState.dragArea = null;
            dragState.pointerId = null;
        }
    }

    if (event.type == "keydown") {
        if (event.key === "Escape" && dragState.active) {
            endDrag(true);
            dragState.pending = false;
            dragState.active = false;
            dragState.card = null;
            dragState.dragArea = null;
            dragState.pointerId = null;
        }
    }
}

function startDrag(event) {
    dragState.pending = false;
    dragState.active = true;

    const {
        card,
        boundingRect,
        offsetX,
        offsetY
    } = dragState;

    document.body.classList.add("is-dragging");
    card.style.position = "fixed";
    card.style.width = boundingRect.width + "px";
    card.style.height = boundingRect.height + "px";
    card.style.left = "0";
    card.style.top = "0";
    card.style.margin = "0";
    card.style.pointerEvents = "none";
    card.style.zIndex = "9999";
    card.classList.add("dragging");

    updateCardPosition(event.clientX, event.clientY);

    const placeHolder = document.createElement("section");
    placeHolder.className = "task-placeholder";
    placeHolder.style.width = boundingRect.width + "px";
    placeHolder.style.height = boundingRect.height + "px";

    card.parentElement.insertBefore(placeHolder, card);
    dragState.placeHolder = placeHolder;

    startAutoScroll();
}

function moveDrag(event) {
    updateCardPosition(event.clientX, event.clientY);

    const container = getContainerUnderPoint(event.clientX, event.clientY);

    if (!container) return

    const index = getCardIndexInContainer(container, event.clientY);


    if (container === dragState.lastContainer && index === dragState.lastIndex) {
        return;
    }

    dragState.lastContainer = container;
    dragState.lastIndex = index;

    movePlaceholder(container, index);
}

function endDrag(cancel = false) {
    const { card, placeHolder, sourceContainer, nextSibling } = dragState;
    if (!card) return;

    if (placeHolder) {
        if (cancel) {
            if (nextSibling && nextSibling.parentElement) {
                nextSibling.parentElement.insertBefore(card, nextSibling);
            } else if (sourceContainer) {
                sourceContainer.appendChild(card);
            }
            placeHolder.remove();
        } else {
            placeHolder.parentElement.insertBefore(card, placeHolder);
            placeHolder.remove();
        }
    }

    const prevRect = card.getBoundingClientRect();

    document.body.classList.remove('is-dragging');
    card.style.position = '';
    card.style.width = '';
    card.style.height = '';
    card.style.left = '';
    card.style.top = '';
    card.style.margin = '';
    card.style.pointerEvents = '';
    card.style.zIndex = '';
    card.style.transform = '';

    const newRect = card.getBoundingClientRect();
    const dx = prevRect.left - newRect.left;
    const dy = prevRect.top - newRect.top;

    if (dx !== 0 || dy !== 0) {
        card.animate(
            [
                { transform: `translate(${dx}px, ${dy}px)` },
                { transform: 'translate(0, 0)' }
            ],
            { duration: 200, easing: 'ease' }
        );
    }

    stopAutoScroll();

    card.classList.remove('dragging');

    rebuildAllContainers();
    updateEmptyMessages();

    dragState.placeHolder = null;
    dragState.lastContainer = null;
    dragState.lastIndex = null;
    dragState.sourceContainer = null;
    dragState.nextSibling = null;
}

function updateCardPosition(x, y) {
    const {
        card,
        offsetX,
        offsetY
    } = dragState;
    card.style.transform = `translate(${x - offsetX}px, ${y - offsetY}px)`
}

function getContainerUnderPoint(x, y) {
    const ele = document.elementFromPoint(x, y);
    if (!ele) return null;
    return ele.closest(".kanban-container");
}

function getCardIndexInContainer(container, y) {
    const cards = [...container.querySelectorAll('.task-item-container:not(.dragging)')];

    for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;

        if (y < centerY) {
            return i;
        }
    }

    return cards.length;
}

function movePlaceholder(container, index) {
    const { placeHolder } = dragState;
    if (!placeHolder) return;
    const emptyMsg = container.querySelector('.no-kanban-data');
    if (emptyMsg) emptyMsg.style.display = 'none';

    const cards = [...container.querySelectorAll('.task-item-container:not(.dragging)')];

    const prevRects = flipCapture();

    if (index >= cards.length) {
        container.appendChild(placeHolder);
    } else {
        container.insertBefore(placeHolder, cards[index]);
    }

    flipAnimate(prevRects);
}

function updateEmptyMessages() {
    const containers = document.querySelectorAll('.kanban-container');

    containers.forEach(container => {
        let emptyMsg = container.querySelector('.no-kanban-data');
        const cards = container.querySelectorAll('.task-item-container');
        const isEmpty = cards.length === 0;

        if (isEmpty) {
            if (!emptyMsg) {
                emptyMsg = document.createElement('p');
                emptyMsg.className = 'no-kanban-data';
                emptyMsg.innerHTML = 'هنوز چیزی وارد نشده<span>: )</span>';
                container.appendChild(emptyMsg);
            }
            emptyMsg.style.display = '';
        } else {
            if (emptyMsg) emptyMsg.style.display = 'none';
        }
    });
}

function getStorageKeyFromContainer(container) {
    const itemContainer = container.closest('.item-container');
    if (!itemContainer) return null;

    const titleEl = itemContainer.querySelector('.title');
    if (!titleEl) return null;

    const title = titleEl.innerText.trim();

    if (title.includes('وظایف'))       return 'Kanban data | Task';
    if (title.includes('درحال انجام')) return 'Kanban data | Pending';
    if (title.includes('انجام شده'))   return 'Kanban data | Done';

    return null;
}

function rebuildAllContainers() {
    const allTasks = ['Task', 'Pending', 'Done'].flatMap(type => {
        const arr = JSON.parse(localStorage.getItem(`Kanban data | ${type}`) || '[]');
        return arr;
    });

    const taskMap = new Map(allTasks.map(t => [t.id, t]));

    document.querySelectorAll('.kanban-container').forEach(container => {
        const key = getStorageKeyFromContainer(container);
        if (!key) return;

        const cards = [...container.querySelectorAll('.task-item-container')];
        const newArray = cards.map(c => taskMap.get(c.dataset.id)).filter(Boolean);

        if (newArray.length === 0) {
            localStorage.removeItem(key);
        } else {
            localStorage.setItem(key, JSON.stringify(newArray));
        }
    });
}

function autoScroll() {
    autoScrollVertical();
    autoScrollHorizontal();
}

function startAutoScroll() {
    if (dragState.autoScrollRAF) return;

    function loop() {
        if (!dragState.active) {
            dragState.autoScrollRAF = null;
            return;
        }
        autoScroll();
        dragState.autoScrollRAF = requestAnimationFrame(loop);
    }
    dragState.autoScrollRAF = requestAnimationFrame(loop);
}

function stopAutoScroll() {
    if (dragState.autoScrollRAF) {
        cancelAnimationFrame(dragState.autoScrollRAF);
        dragState.autoScrollRAF = null;
    }
}

function autoScrollHorizontal() {
    const scroller = document.querySelector('#main-section');
    if (!scroller) return;

    const rect = scroller.getBoundingClientRect();
    const threshold = 60;
    const maxSpeed = 15;

    const x = dragState.lastX;
    let scrollAmount = 0;

    if (x > rect.right - threshold) {
        const dist = x - (rect.right - threshold);
        scrollAmount = (dist / threshold) * maxSpeed;
    } else if (x < rect.left + threshold) {
        const dist = (rect.left + threshold) - x;
        scrollAmount = -(dist / threshold) * maxSpeed;
    }

    if (scrollAmount !== 0) {
        scroller.scrollLeft += scrollAmount;
    }
}

function autoScrollVertical() {
    const container = getContainerUnderPoint(dragState.lastX, dragState.lastY);
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const threshold = 60;
    const maxSpeed = 10;

    const y = dragState.lastY;
    let scrollAmount = 0;

    if (y > rect.bottom - threshold) {
        const dist = y - (rect.bottom - threshold);
        scrollAmount = (dist / threshold) * maxSpeed;
    }
    else if (y < rect.top + threshold) {
        const dist = (rect.top + threshold) - y;
        scrollAmount = -(dist / threshold) * maxSpeed;
    }

    if (scrollAmount !== 0) {
        container.scrollTop += scrollAmount;
    }
}