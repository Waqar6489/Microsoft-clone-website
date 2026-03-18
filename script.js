// select elements
const hamburger = document.querySelector(".hamburger");
const navLeft = document.querySelector(".nav-link-left");
const navRight = document.querySelector(".menu2");

// toggle active class on click
hamburger.addEventListener("click", () => {
    navLeft.classList.toggle("active");
    navRight.classList.toggle("active");
});

