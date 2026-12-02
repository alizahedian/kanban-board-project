export function flipCapture() {
    const map = new Map();
    document.querySelectorAll('.task-item-container:not(.dragging)').forEach(card => {
        map.set(card, card.getBoundingClientRect());
    });
    return map;
}

export function flipAnimate(prevRects) {
    prevRects.forEach((prevRect, card) => {
        if (!card.isConnected) return;

        const newRect = card.getBoundingClientRect();

        const dx = prevRect.left - newRect.left;
        const dy = prevRect.top - newRect.top;

        if (dx === 0 && dy === 0) return;

        card.animate(
            [
                { transform: `translate(${dx}px, ${dy}px)` },
                { transform: 'translate(0, 0)' }
            ],
            {
                duration: 200,
                easing: 'ease',
            }
        );
    });
}