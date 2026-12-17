
const form = document.getElementById("contactForm");

// EMAILJS INITIALIZATION

emailjs.init({
    publicKey: "_3L_5teBB5oIpPKH3"
});

// CONTACT FORM

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = document.getElementById("response");

    response.textContent = "Sending message...";

    try {
        await emailjs.send(
            "service_z6anrj6",
            "template_3lj0iyl",
            {
                name: name,
                email: email,
                message: message
            }
        );

        response.textContent = "Message sent successfully!";
        form.reset();

    } catch (error) {
        console.error(error);
        response.textContent = "Message failed. Please try again.";
    }

});


// DARK / LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    themeToggle.textContent = "🌙 Dark Mode";
} else {
    document.body.classList.remove("light-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

// Toggle theme
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

});


// ANIMATED TYPING EFFECT

const words = [
    "Web Developer",
    "C++ Programmer",
    "Flutter Developer",
    "Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 60 : 120;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// SCROLL REVEAL ANIMATION

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

sections.forEach(function(section) {
    observer.observe(section);
});
// LOADING SCREEN

window.addEventListener("load", function() {
    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(function() {
        loader.style.display = "none";
    }, 500);
});