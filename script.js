const nav = document.querySelector("#site-nav");
const menuToggle = document.querySelector(".menu-toggle");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".service-row").forEach((row) => {
  row.addEventListener("click", () => {
    const service = row.dataset.service;
    const selector = document.querySelector("#booking-form select[name='service']");
    selector.value = service;
    document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
    selector.focus({ preventScroll: true });
  });
});

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const message = [
    "Вітаю! Хочу записатися в SL.Detailing.",
    `Ім'я: ${form.get("name")}`,
    `Авто: ${form.get("vehicle")}`,
    `Послуга: ${form.get("service")}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/380730230073?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".service-row, .step, .intro-copy, .services-heading");
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealElements.forEach((element) => observer.observe(element));
}
