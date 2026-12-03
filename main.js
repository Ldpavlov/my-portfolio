const dialog = document.querySelector("dialog");
const grid = document.querySelector(".grid");

if (typeof dialog.showModal === "function") {
    grid.addEventListener("click", (event) => {
        const link = event.target.closest(".photo");
        if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

        event.preventDefault();
        dialog.querySelector("img").src = link.href;
        dialog.querySelector("#caption").textContent = link.textContent.trim();
        dialog.showModal();
    });

    dialog.querySelector("button").addEventListener("click", () => dialog.close());
}
