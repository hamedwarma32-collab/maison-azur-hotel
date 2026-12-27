const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest("a[href]");
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.hasAttribute("download")
    ) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (
      destination.protocol !== window.location.protocol ||
      destination.host !== window.location.host ||
      !destination.pathname.toLowerCase().endsWith(".html") ||
      destination.pathname === window.location.pathname
    ) {
      return;
    }

    event.preventDefault();
    if (!document.body.classList.contains("page-closing")) {
      document.body.classList.add("page-closing");
      window.setTimeout(() => window.location.assign(destination.href), 580);
    }
  });
}

const navigationToggle = document.getElementById("nav-toggle");
const navigationMenu = document.getElementById("hotel-nav");

if (navigationToggle && navigationMenu) {
  navigationToggle.addEventListener("click", () => {
    const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true";
    navigationToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigationMenu.hidden = isExpanded;
  });
}

const pageName = document.body.dataset.page;
for (const link of document.querySelectorAll(".nav-link")) {
  if (link.dataset.route === pageName) {
    link.setAttribute("aria-current", "page");
  } else {
    link.removeAttribute("aria-current");
  }
}

const today = document.getElementById("today");
if (today) {
  today.textContent = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
}

const arrivalDate = document.querySelector("[data-arrival-date]");
const departureDate = document.querySelector("[data-departure-date]");
if (arrivalDate && departureDate) {
  const validateDates = () => {
    departureDate.min = arrivalDate.value;
    departureDate.setCustomValidity(
      arrivalDate.value && departureDate.value && departureDate.value <= arrivalDate.value
        ? "La date de départ doit être postérieure à la date d’arrivée."
        : ""
    );
  };

  arrivalDate.addEventListener("change", validateDates);
  departureDate.addEventListener("change", validateDates);
}

const form = document.querySelector("[data-local-form]");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("form-feedback").textContent =
      "Le formulaire est valide, mais aucune sauvegarde n’est configurée pour le moment.";
  });
}

const loginForm = document.querySelector("[data-prototype-login]");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("login-feedback").textContent =
      "Prototype uniquement : aucune connexion réelle ni vérification de compte n’est configurée.";
  });
}

const registrationForm = document.querySelector("[data-prototype-signup]");
if (registrationForm) {
  const password = registrationForm.elements.namedItem("password");
  const passwordConfirmation = registrationForm.elements.namedItem("passwordConfirmation");
  const validatePasswordConfirmation = () => {
    passwordConfirmation.setCustomValidity(
      password.value === passwordConfirmation.value
        ? ""
        : "Les mots de passe ne correspondent pas."
    );
  };

  password.addEventListener("input", validatePasswordConfirmation);
  passwordConfirmation.addEventListener("input", validatePasswordConfirmation);
  registrationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("signup-feedback").textContent =
      "Prototype uniquement : aucun compte n’est créé ni enregistré.";
  });
}
