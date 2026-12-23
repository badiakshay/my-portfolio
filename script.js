/* ===================================
   1. DARK / LIGHT THEME
=================================== */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark" || savedTheme === "light") {

    document.documentElement.setAttribute("data-theme", savedTheme);

} else {

    document.documentElement.setAttribute("data-theme", "light");

}


// Update theme icon

function updateThemeIcon() {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    themeIcon.textContent =
        currentTheme === "dark" ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
    );

}

updateThemeIcon();


// Toggle theme

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute(
        "data-theme",
        newTheme
    );

    localStorage.setItem("portfolio-theme", newTheme);

    updateThemeIcon();

});


/* ===================================
   2. MOBILE NAVIGATION
=================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


// Open and close menu

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


// Close menu after clicking a link

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// Close menu using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.focus();

    }

});


/* ===================================
   3. SCROLL REVEAL ANIMATION
=================================== */

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


if (!prefersReducedMotion) {

    const revealElements = document.querySelectorAll(
        ".section-label, .about-content, .skills-content, " +
        ".projects-heading, .project-row, .contact-content"
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    const observer = new IntersectionObserver(

        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12,

            rootMargin: "0px 0px -40px 0px"

        }

    );


    revealElements.forEach(element => {

        observer.observe(element);

    });

}


/* ===================================
   4. CURRENT YEAR
=================================== */

// Update copyright year automatically

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Badi Akshay. All rights reserved.`;

}


/* ===================================
   5. IMAGE FALLBACK
=================================== */

// Handle missing profile photograph

const profileImage = document.querySelector(".hero-image img");

profileImage.addEventListener("error", () => {

    profileImage.alt = "Profile photograph not available";

    profileImage.style.objectFit = "contain";

});