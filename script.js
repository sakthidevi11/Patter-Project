const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isExpanded);
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  const status = document.querySelector("#form-status");
  const emailInput = contactForm.querySelector("#email");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!(status instanceof HTMLElement) || !(emailInput instanceof HTMLInputElement)) return;

    status.classList.remove("is-error");
    status.textContent = "";

    const email = emailInput.value.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!contactForm.checkValidity() || !emailIsValid) {
      status.classList.add("is-error");
      status.textContent = !emailIsValid
        ? "Please enter a valid email address (for example, you@example.com)."
        : "Please fill in your name, email address, and message.";
      if (!emailIsValid) emailInput.focus();
      else contactForm.reportValidity();
      return;
    }

    status.textContent = "Looks good! This demo form is not connected to a mail service, so your message was not sent.";
  });
}
