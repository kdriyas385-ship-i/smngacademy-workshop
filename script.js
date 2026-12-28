// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// SELECT WORKSHOP FROM WORKSHOP CARD
const workshopButtons = document.querySelectorAll(".workshop-btn");

workshopButtons.forEach(button => {
    button.addEventListener("click", () => {
        const workshop = button.dataset.workshop;
        const select = document.getElementById("workshopSelect");

        if (workshop === "Smart Automation") {
            select.value = "Smart Automation - 45 Hours";
        } else {
            select.value = "Fullstack AI - 60 Hours";
        }
    });
});

// WORKSHOP BRIEF DETAILS
// These are brief descriptions/topics based on the workshop names.
// Replace the topic text with the academy's confirmed syllabus if needed.
const workshopDetails = {
    "Smart Automation": {
        description: "Discover how smart automation can simplify repetitive tasks, improve productivity and make workflows more efficient.",
        topics: [
            "Introduction to Smart Automation",
            "Understanding automation concepts",
            "Practical automation applications",
            "Real-world workflow examples"
        ]
    },
    "Fullstack AI": {
        description: "Explore full-stack application development and understand how Artificial Intelligence can be integrated into modern applications.",
        topics: [
            "Introduction to Fullstack AI",
            "Frontend and backend concepts",
            "AI integration in applications",
            "Practical application development"
        ]
    }
};

const workshopModal = document.getElementById("workshopModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalTopics = document.getElementById("modalTopics");
const closeModalButton = document.getElementById("closeModal");
const modalRegister = document.getElementById("modalRegister");

function closeWorkshopModal() {
    workshopModal.classList.remove("active");
    workshopModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
}

document.querySelectorAll(".view-details-btn").forEach(button => {
    button.addEventListener("click", () => {
        const workshop = button.dataset.workshop;
        const details = workshopDetails[workshop];

        if (!details) return;

        modalTitle.textContent = workshop;
        modalDescription.textContent = details.description;
        modalTopics.replaceChildren();

        details.topics.forEach(topic => {
            const li = document.createElement("li");
            const icon = document.createElement("i");
            icon.className = "fa-solid fa-circle-check";
            li.append(icon, document.createTextNode(" " + topic));
            modalTopics.appendChild(li);
        });

        modalRegister.onclick = () => {
            const select = document.getElementById("workshopSelect");
            select.value = workshop === "Smart Automation"
                ? "Smart Automation - 45 Hours"
                : "Fullstack AI - 60 Hours";

            closeWorkshopModal();
            document.getElementById("register").scrollIntoView({
                behavior: "smooth"
            });
        };

        workshopModal.classList.add("active");
        workshopModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeModalButton.focus();
    });
});

// CLOSE MODAL WITH CLOSE BUTTON
closeModalButton.addEventListener("click", closeWorkshopModal);

// CLOSE MODAL WHEN CLICKING THE BACKDROP
workshopModal.addEventListener("click", event => {
    if (event.target === workshopModal) {
        closeWorkshopModal();
    }
});

// CLOSE MODAL WITH ESCAPE KEY
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && workshopModal.classList.contains("active")) {
        closeWorkshopModal();
    }
});

// WHATSAPP REGISTRATION
const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const college = document.getElementById("collegeName").value.trim();
    const workshop = document.getElementById("workshopSelect").value;

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (!workshop) {
        alert("Please select a workshop.");
        return;
    }

    // Academy WhatsApp number with country code, without + or spaces.
    const academyNumber = "917358812100";

    const message =
`Hello SMNG Academy!

I would like to register for your workshop.

Student Name: ${name}
Mobile Number: ${phone}
College: ${college || "Not provided"}
Workshop: ${workshop}

Please share more details about the workshop.

Thank you!`;

    const whatsappURL = "https://wa.me/" + academyNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
