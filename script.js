// Mobile Navbar Toggle
const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => {
        navbar.classList.toggle("open");
    });

    navbar.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navbar.classList.remove("open");
        });
    });
}

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const isOpen = item.classList.toggle("active");
        const icon = btn.querySelector("span");
        if (icon) icon.textContent = isOpen ? "−" : "+";
    });
});