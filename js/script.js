const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");

    const isExpanded =
        navToggle.getAttribute("aria-expanded") === "true";

    navToggle.setAttribute("aria-expanded", !isExpanded);
});
