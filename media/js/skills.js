document.addEventListener("DOMContentLoaded", () => {
    const search = document.querySelector('#skills input[name="search"]');
    const results = document.querySelector("#search-results");

    if (!search || !results) return;

    const defaultResults = results.innerHTML;

    search.addEventListener("input", () => {
        if (!search.value.trim()) {
            results.innerHTML = defaultResults;
        }
    });
});
