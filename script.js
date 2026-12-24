
// Dark and light mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.innerHTML = "🌙";
        localStorage.setItem("theme", "light");
    } else {
        themeBtn.innerHTML = "☀️";
        localStorage.setItem("theme", "dark");
    }

});

// Remember selected theme after refresh

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeBtn.innerHTML = "🌙";
}

// Mobile navigation menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

// Close mobile menu after clicking a link

document.querySelectorAll("#navLinks a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});

// Automatic copyright year

document.querySelector("footer p").innerHTML =
    "© " + new Date().getFullYear() +
    " Snehasish Pramanik | All Rights Reserved";
