
// Get HTML Elements

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const backToTop = document.getElementById("backToTop");

const year = document.getElementById("year");


// ==============================
// 1. Update Copyright Year
// ==============================

year.textContent = new Date().getFullYear();


// ==============================
// 2. Mobile Navigation
// ==============================

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close menu after clicking a link

document.querySelectorAll(".nav-link").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});


// ==============================
// 3. Back To Top Button
// ==============================

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 450
    );

}, { passive: true });


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==============================
// 4. Active Navigation Link
// ==============================

const sections = document.querySelectorAll(
    "main section[id]"
);

const navItems = document.querySelectorAll(
    ".nav-link"
);


const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                navItems.forEach((item) => {

                    item.classList.toggle(
                        "active",
                        item.getAttribute("href") ===
                        `#${entry.target.id}`
                    );

                });

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach((section) => {

    sectionObserver.observe(section);

});
