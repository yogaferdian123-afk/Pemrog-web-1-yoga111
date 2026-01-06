const items = document.querySelectorAll(".item");

items.forEach(item => {
    const header = item.querySelector(".item-header");

    header.addEventListener("click", () => {
        item.classList.toggle("active");
    });
});

