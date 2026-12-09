
// =========================================
// 1. PROJECT FILTERING
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Get the selected category
            const selectedFilter = button.dataset.filter;

            // Remove active class from all buttons
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            // Highlight selected button
            button.classList.add("active");

            // Loop through all projects
            projects.forEach(function (project) {

                const projectCategory = project.dataset.category;

                // Display all projects or matching categories
                if (
                    selectedFilter === "all" ||
                    selectedFilter === projectCategory
                ) {

                    project.classList.remove("hidden");

                } else {

                    project.classList.add("hidden");

                }

            });

        });

    });


    // =========================================
    // 2. ACTIVE NAVIGATION LINK
    // =========================================

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(
        ".portfolio-navbar .nav-link"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const currentSection = entry.target.id;

                navLinks.forEach(function (link) {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") === "#" + currentSection
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {

        rootMargin: "-25% 0px -65% 0px"

    });


    // Observe every section
    sections.forEach(function (section) {

        observer.observe(section);

    });


    // =========================================
    // 3. MOBILE NAVIGATION
    // =========================================

    const navLinksAll = document.querySelectorAll(
        ".portfolio-navbar .nav-link"
    );

    const navbarCollapse = document.querySelector("#mainNavbar");

    navLinksAll.forEach(function (link) {

        link.addEventListener("click", function () {

            // Close mobile navbar after selecting a section
            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show")
            ) {

                const collapse = bootstrap.Collapse.getOrCreateInstance(
                    navbarCollapse
                );

                collapse.hide();

            }

        });

    });

});