document.addEventListener("DOMContentLoaded", () => {
    // 1. Dynamic Footer Year
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Mobile Navigation Menu
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => navLinks.classList.remove("open"));
        });
    }

    // 3. Copy Email to Clipboard (only runs on pages with #copy-email-btn)
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
            const email = copyBtn.dataset.email;
            try {
                await navigator.clipboard.writeText(email);
                const originalText = copyBtn.textContent;
                copyBtn.textContent = "Copied! ✓";
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // 4. Project Category Filtering + Live Search (only runs on index.html)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    const searchInput = document.getElementById("project-search");
    const projectCount = document.getElementById("project-count");

    if (searchInput && projectCount && projectCards.length > 0) {
        let activeCategory = "all";

        function updateProjects() {
            const query = searchInput.value.trim().toLowerCase();
            let visibleCount = 0;

            projectCards.forEach((card) => {
                const categories = card.dataset.category.split(" ");
                const text = card.textContent.toLowerCase();

                const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
                const matchesSearch = !query || text.includes(query);

                if (matchesCategory && matchesSearch) {
                    card.classList.remove("hidden");
                    visibleCount++;
                } else {
                    card.classList.add("hidden");
                }
            });

            projectCount.textContent = `Showing ${visibleCount} of ${projectCards.length} projects`;
        }

        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                filterButtons.forEach((b) => b.classList.remove("active"));
                btn.classList.add("active");
                activeCategory = btn.dataset.filter;
                updateProjects();
            });
        });

        searchInput.addEventListener("input", updateProjects);
        updateProjects();
    }

    // 5. Scroll Reveal & Active Nav Link Highlighting
    const sections = document.querySelectorAll("section.section");
    const navItems = document.querySelectorAll(".nav-link");

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                }
            });
        },
        { threshold: 0.1 }
    );

    sections.forEach((section) => revealObserver.observe(section));

    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navItems.forEach((link) => {
                        const href = link.getAttribute("href");
                        if (href && href.startsWith("#")) {
                            link.classList.toggle("active", href === `#${id}`);
                        }
                    });
                }
            });
        },
        { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));

    // 6. Developer Console Whale Easter Egg
    console.log(
        `%c
        .-------------.__
       /   _   _   _     \\      Hey there, curious inspector!
      |   (_) (_) (_)     |     Welcome to Mia Frattasio's portfolio.
       \\                 /  _   Built with clean code, cybersecurity rigor,
        '-.___________.-'  / \\  and a love for the ocean & trails.
                      \\___/
        `,
        "color: #db2777; font-family: monospace; font-size: 12px; font-weight: bold;"
    );
});
