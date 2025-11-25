const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");
const items = document.querySelectorAll(".menu-item > .toggle-btn");

hamburger.addEventListener("click", () => {
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
});

items.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        const parent = btn.parentElement;
        parent.classList.toggle("active");
    });
});
