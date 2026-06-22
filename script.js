document.addEventListener("DOMContentLoaded", () => {
    // --- Render Portfolio Cards Dynamically ---
    const portfolioGrid = document.getElementById("portfolio-grid");
    if (portfolioGrid && typeof projectsData !== 'undefined') {
        portfolioGrid.innerHTML = projectsData.map(project => {
            const techSpans = project.cardTech.map(t => `<span>${t}</span>`).join('\n                            ');
            return `
                <div class="project-card reveal-item" data-category="${project.category}" data-project-id="${project.id}">
                    <div class="project-img-wrapper">
                        <img src="${project.img}" alt="${project.imgAlt || project.name}" class="project-img" loading="lazy">
                        <div class="project-overlay">
                            <span class="view-btn">ดูรายละเอียดโปรเจกต์ <i data-lucide="external-link"></i></span>
                        </div>
                    </div>
                    <div class="project-info">
                        <span class="project-tag-badge">${project.tagBadge}</span>
                        <h3 class="project-name">${project.name}</h3>
                        <p class="project-desc">${project.shortDesc}</p>
                        <div class="project-tech">
                            ${techSpans}
                        </div>
                    </div>
                </div>`;
        }).join('\n');
    }

    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- Navbar Scroll Behavior & Link Highlighting ---
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scroll-scrolled");
        } else {
            navbar.classList.remove("scroll-scrolled");
        }
        
        // Highlight active nav links on scroll
        const sections = document.querySelectorAll("section");
        const navLinks = document.querySelectorAll(".nav-link");
        
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            const icon = menuToggle.querySelector("i");
            if (navMenu.classList.contains("active")) {
                icon.setAttribute("data-lucide", "x");
            } else {
                icon.setAttribute("data-lucide", "menu");
            }
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        // Close menu on link click
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                const icon = menuToggle.querySelector("i");
                icon.setAttribute("data-lucide", "menu");
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });
    }

    // --- Portfolio Filtering ---
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                if (filterValue === "all" || category === filterValue) {
                    card.style.display = "flex";
                    // trigger reflow
                    void card.offsetWidth;
                    card.classList.remove("filtered-out");
                } else {
                    card.classList.add("filtered-out");
                    setTimeout(() => {
                        if (card.classList.contains("filtered-out")) {
                            card.style.display = "none";
                        }
                    }, 500);
                }
            });
        });
    });

    // --- Project Detail Modal Logic ---
    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close");
    const backdrop = document.querySelector(".modal-backdrop");
    
    const modalImg = document.getElementById("modal-project-img");
    const modalBadge = document.getElementById("modal-project-badge");
    const modalName = document.getElementById("modal-project-name");
    const modalDesc = document.getElementById("modal-project-desc");
    const modalFeaturesList = document.getElementById("modal-project-features");
    const modalTechTags = document.getElementById("modal-project-tech");
    const modalLiveLink = document.getElementById("modal-live-link");

    function openModal(projectId) {
        const data = projectsData.find(p => p.id == projectId);
        if (!data) return;

        // Set Content
        modalImg.src = data.img;
        modalImg.alt = data.name;
        modalBadge.textContent = data.tagBadge;
        modalName.textContent = data.name;
        modalDesc.textContent = data.desc;

        // Features list
        modalFeaturesList.innerHTML = "";
        data.features.forEach(feat => {
            const li = document.createElement("li");
            li.textContent = feat;
            modalFeaturesList.appendChild(li);
        });

        // Tech tags
        modalTechTags.innerHTML = "";
        data.modalTech.forEach(techName => {
            const span = document.createElement("span");
            span.textContent = techName;
            modalTechTags.appendChild(span);
        });

        // Links
        modalLiveLink.href = data.liveLink;

        // Open Modal view
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    // Bind click events to project cards
    projectCards.forEach(card => {
        card.addEventListener("click", () => {
            const projectId = card.getAttribute("data-project-id");
            openModal(projectId);
        });
    });

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    // Close on ESC key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
    });

    // --- Intersection Observer for Scroll Reveal ---
    const revealItems = document.querySelectorAll(".reveal-item");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });
    revealItems.forEach(item => revealObserver.observe(item));

    // --- Scroll to Top Button ---
    const scrollTopBtn = document.getElementById("scroll-to-top");
    if (scrollTopBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add("visible");
            } else {
                scrollTopBtn.classList.remove("visible");
            }
        });
        
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
