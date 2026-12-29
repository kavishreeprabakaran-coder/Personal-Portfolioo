
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("formStatus").textContent =
            "Thank you! Your form has been validated.";

        form.reset();
    });
}
