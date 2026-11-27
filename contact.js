const contactForm = document.getElementById("contact-form");
const emailStatus = document.getElementById("email-status");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const firstName = String(formData.get("firstName")).trim();
    const surname = String(formData.get("surname")).trim();
    const phone = String(formData.get("phone")).trim();
    const message = String(formData.get("message")).trim();
    const recipient = contactForm.dataset.recipientEmail;
    const subject = `Portfolio contact from ${firstName} ${surname}`;
    const body = [
        `Name: ${firstName}`,
        `Surname: ${surname}`,
        `Phone number: ${phone}`,
        "",
        "Message:",
        message
    ].join("\n");

    emailStatus.textContent = "Your email app should open. Review the message and press Send to deliver it.";
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
