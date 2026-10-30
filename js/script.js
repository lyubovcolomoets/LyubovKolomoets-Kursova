// spingirl
const photos = [
    "images/spinmodel.png",
    "images/spinmodel2.png",
    "images/spinmodel3.png",
    "images/spinmodel4.png"
];

const photo_style = [
    ""

];

let currentIndex = 0;

function nextPhoto() {

    const modelImg = document.getElementById("modelImage");

    if (modelImg) {
        modelImg.classList.remove("photo-shape-" + currentIndex)
    }

    currentIndex++;
    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    if (modelImg) {
        modelImg.src = photos[currentIndex];
        modelImg.classList.add("photo-shape-" + currentIndex)
    }
}

// animation
function checkScroll() {
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add("active");
        }
    });
}

// Ініціалізація після завантаження DOM
function init() {
    window.addEventListener("scroll", checkScroll);
    checkScroll();

    const menuButton = document.querySelector(".mobile-menu-toggle");
    const mainNav = document.querySelector(".main-nav");
    if (menuButton && mainNav) {
        menuButton.addEventListener("click", () => {
            mainNav.classList.toggle("menu-open");
            menuButton.classList.toggle("active");
            const isOpen = mainNav.classList.contains("menu-open");
            menuButton.setAttribute("aria-expanded", isOpen);
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}
