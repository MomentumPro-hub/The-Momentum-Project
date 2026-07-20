const cfg = window.MOMENTUM_CONFIG || {};
const appButtons = document.querySelectorAll("[data-app-store]");
appButtons.forEach((button) => {
  if (cfg.appStoreUrl) {
    button.href = cfg.appStoreUrl;
    button.textContent = "Download on the App Store";
    button.classList.remove("disabled");
  } else {
    button.removeAttribute("href");
    button.textContent = "App Store release coming soon";
    button.classList.add("disabled");
  }
});

document.querySelectorAll("[data-support-email]").forEach((el) => {
  el.textContent = cfg.supportEmail || "support@example.com";
  if (el.tagName === "A") el.href = `mailto:${cfg.supportEmail || "support@example.com"}`;
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(data.get("subject") || "The Momentum Project support request");
    const body = encodeURIComponent(
      `Name: ${data.get("name") || ""}\n\n${data.get("message") || ""}`
    );
    window.location.href = `mailto:${cfg.supportEmail}?subject=${subject}&body=${body}`;
  });
}

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());