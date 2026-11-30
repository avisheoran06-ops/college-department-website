
/* MOBILE NAVIGATION */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function() {
        navLinks.classList.toggle("active");
        menuBtn.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";
        });
    });
}

/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        const result = document.getElementById("formMessage");

        if (!name || !email || !subject || !message) {
            result.style.color = "red";
            result.textContent = "Please fill all fields.";
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            result.style.color = "red";
            result.textContent = "Please enter a valid email address.";
            return;
        }

        result.style.color = "green";
        result.textContent =
            "Thank you, " + name + "! Form submitted successfully.";

        contactForm.reset();
    });
}

console.log("CSE Department Website Loaded Successfully!");
