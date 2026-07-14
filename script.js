// =========================
// LOADER
// =========================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";
        loader.style.visibility = "hidden";
    }, 1000);
});

// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when link clicked

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// =========================
// ACTIVE NAV LINK
// =========================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active-link");
        }

    });

});

// =========================
// BACK TO TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// =========================
// TYPING EFFECT
// =========================

const typingElement = document.querySelector(".typing-text");

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "Web Designer",
    "JavaScript Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {
            isDeleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex === words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".about-card, .skill-card, .certificate-card, .contact-card"
);

function revealOnScroll() {

    revealElements.forEach(item => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";
    item.style.transition = "all 0.8s ease";

});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// =========================
// CONTACT FORM VALIDATION
// =========================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const inputs = form.querySelectorAll("input, textarea");

    let valid = true;

    inputs.forEach(input => {

        if (input.value.trim() === "") {

            input.style.border = "2px solid red";
            valid = false;

        } else {

            input.style.border =
                "1px solid rgba(255,255,255,.1)";
        }

    });

    if (!valid) {

        alert("Please fill all fields!");

        return;
    }

    alert("Message Sent Successfully!");

    form.reset();

});

// =========================
// SKILL BAR ANIMATION
// =========================

const progressBars =
    document.querySelectorAll(".progress span");

function animateBars() {

    progressBars.forEach(bar => {

        const width = bar.style.width;

        bar.style.width = "0";

        setTimeout(() => {
            bar.style.width = width;
            bar.style.transition = "2s";
        }, 300);

    });

}

window.addEventListener("load", animateBars);

// =========================
// FLOATING BLOBS
// =========================

const blob1 = document.querySelector(".blob1");
const blob2 = document.querySelector(".blob2");

window.addEventListener("mousemove", (e) => {

    let x = e.clientX / 40;
    let y = e.clientY / 40;

    blob1.style.transform =
        `translate(${x}px, ${y}px)`;

    blob2.style.transform =
        `translate(${-x}px, ${-y}px)`;

});

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

const navbar = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 10px 30px rgba(0,0,0,0.4)";

    } else {

        navbar.style.boxShadow = "none";
    }

});

// =========================
// CURRENT YEAR AUTO UPDATE
// =========================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.innerHTML =
        `© ${new Date().getFullYear()} Neha Bangarwa. All Rights Reserved.`;
}