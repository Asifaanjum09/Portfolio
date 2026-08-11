// ================= PROJECT DATA =================

const projects = [
    {
        title: "Dreamverse Park",
        description:
            "A responsive amusement park frontend website designed with an engaging user interface, attractive layouts, and interactive elements to provide visitors with an enjoyable browsing experience.",
        technologies: ["HTML", "CSS", "JavaScript"],
        github:
            "https://github.com/Asifaanjum09/Dreamverse-park.git"
    }
];


// ================= DISPLAY PROJECT =================

const projectsContainer =
    document.getElementById("projects-container");


function displayProjects() {

    projectsContainer.innerHTML = "";

    projects.forEach((project, index) => {

        const card = document.createElement("article");

        card.className = "project-card reveal";

        card.innerHTML = `

            <div class="project-image">
                Dreamverse Park
            </div>

            <div class="project-content">

                <p class="section-label">
                    FRONTEND PROJECT
                </p>

                <h3>
                    ${project.title}
                </h3>

                <p>
                    ${project.description}
                </p>

                <div class="project-tech">

                    ${project.technologies
                        .map(tech => `<span>${tech}</span>`)
                        .join("")}

                </div>

                <div class="project-buttons">

                    <a
                        href="${project.github}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn primary-btn"
                    >
                        GitHub →
                    </a>

                    <button
                        class="btn secondary-btn"
                        onclick="openProject(${index})"
                    >
                        Details
                    </button>

                </div>

            </div>
        `;

        projectsContainer.appendChild(card);
    });

    observeRevealElements();
}


// ================= PROJECT MODAL =================

const modal =
    document.getElementById("project-modal");

const modalTitle =
    document.getElementById("modal-title");

const modalDescription =
    document.getElementById("modal-description");

const modalTech =
    document.getElementById("modal-tech");

const modalGithub =
    document.getElementById("modal-github");

const modalClose =
    document.getElementById("modal-close");


function openProject(index) {

    const project = projects[index];

    modalTitle.textContent =
        project.title;

    modalDescription.textContent =
        project.description;

    modalTech.innerHTML =
        project.technologies
            .map(tech => `<span>${tech}</span>`)
            .join("");

    modalGithub.href =
        project.github;

    modal.classList.add("show");

    document.body.style.overflow = "hidden";
}


function closeProject() {

    modal.classList.remove("show");

    document.body.style.overflow = "";
}


modalClose.addEventListener(
    "click",
    closeProject
);


modal.addEventListener(
    "click",
    function(event) {

        if (event.target === modal) {
            closeProject();
        }

    }
);


// ================= MOBILE MENU =================

const menuBtn =
    document.getElementById("menu-btn");

const navMenu =
    document.getElementById("nav-menu");


menuBtn.addEventListener(
    "click",
    () => {

        navMenu.classList.toggle("show");

    }
);


document.querySelectorAll(".nav-link")
    .forEach(link => {

        link.addEventListener(
            "click",
            () => {

                navMenu.classList.remove("show");

            }
        );

    });


// ================= NAVBAR SCROLL =================

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }

    }
);


// ================= ACTIVE NAVIGATION =================

const sections =
    document.querySelectorAll("section");

const navLinks =
    document.querySelectorAll(".nav-link");


window.addEventListener(
    "scroll",
    () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            const sectionHeight =
                section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                current =
                    section.getAttribute("id");

            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            if (
                link.getAttribute("href") ===
                `#${current}`
            ) {

                link.classList.add("active");

            }

        });

    }
);


// ================= SCROLL REVEAL =================

function observeRevealElements() {

    const elements =
        document.querySelectorAll(".reveal");

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(element => {

        if (!element.classList.contains("visible")) {
            observer.observe(element);
        }

    });
}


// ================= CONTACT FORM =================

const contactForm =
    document.getElementById("contact-form");

const formMessage =
    document.getElementById("form-message");


contactForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            formMessage.textContent =
                "Please fill in all fields.";

            return;

        }


        formMessage.textContent =
            "Thank you! Your message has been prepared.";

        contactForm.reset();

    }
);


// ================= INITIALIZE =================

displayProjects();

observeRevealElements();