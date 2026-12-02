document.addEventListener("DOMContentLoaded", () => {
    const search = document.querySelector("#website-search");
    const cards = document.querySelectorAll(".website-card");
    const emptyState = document.querySelector("#website-empty");

    if (!search || !cards.length || !emptyState) return;

    search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        let visibleCount = 0;

        cards.forEach((card) => {
            const matches = !query || card.dataset.search.includes(query);
            card.hidden = !matches;
            if (matches) visibleCount += 1;
        });

        emptyState.hidden = visibleCount > 0;
    });
});
