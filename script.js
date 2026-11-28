
// =====================================
// 1. Get HTML Elements
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const year = document.getElementById("year");


// =====================================
// 2. Update Copyright Year
// =====================================

if (year) {
    year.textContent = new Date().getFullYear();
}


// =====================================
// 3. Mobile Navigation Menu
// =====================================

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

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


    // Close menu when clicking a navigation link

    document.querySelectorAll(".nav-link").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


// =====================================
// 4. Back To Top Button
// =====================================

if (backToTop) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 450) {

            backToTop.classList.add("visible");

        } else {

            backToTop.classList.remove("visible");

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// =====================================
// 5. Active Navigation Link
// =====================================

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navItems.forEach(function (item) {

                        item.classList.toggle(
                            "active",
                            item.getAttribute("href") === "#" + entry.target.id
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );


    sections.forEach(function (section) {

        sectionObserver.observe(section);

    });

}
