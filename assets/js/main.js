// LH Art's Landing Page
// Para trocar telefone: edite PHONE_NUMBER abaixo no formato DDI + DDD + número, sem espaços.

const PHONE_NUMBER = "5551995076594";
const DEFAULT_MESSAGE = "Olá! Vim pela página da LH Art's e gostaria de solicitar um orçamento para móveis planejados.";

const buildWhatsAppUrl = (message = DEFAULT_MESSAGE) => {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};

const setupWhatsAppLinks = () => {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.setAttribute("href", buildWhatsAppUrl());
  });
};

const setupHeader = () => {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");

  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  toggle?.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    menu?.classList.toggle("is-open", !isOpen);
  });

  menu?.querySelectorAll("a").forEach((anchor) => {
    anchor.addEventListener("click", () => {
      toggle?.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    });
  });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
};

const setupReveal = () => {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
};

const setupFilters = () => {
  const buttons = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      buttons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      cards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
};

const setupLightbox = () => {
  const modal = document.querySelector("[data-lightbox-modal]");
  const modalImg = document.querySelector("[data-lightbox-img]");
  const closeButton = document.querySelector("[data-lightbox-close]");
  const triggers = document.querySelectorAll("[data-lightbox]");

  const open = (src, alt) => {
    if (!modal || !modalImg) return;
    modalImg.setAttribute("src", src);
    modalImg.setAttribute("alt", alt || "Projeto ampliado");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const close = () => {
    if (!modal || !modalImg) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.setAttribute("src", "");
    document.body.style.overflow = "";
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const img = trigger.querySelector("img");
      open(trigger.dataset.lightbox, img?.alt);
    });
  });

  closeButton?.addEventListener("click", close);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
};

const setupLeadForm = () => {
  const form = document.querySelector("[data-lead-form]");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const room = String(data.get("room") || "").trim();
    const city = String(data.get("city") || "").trim();
    const message = String(data.get("message") || "").trim();

    const text = [
      "Olá! Vim pela página da LH Art's e gostaria de solicitar um orçamento.",
      name ? `Nome: ${name}` : "",
      room ? `Ambiente: ${room}` : "",
      city ? `Cidade/Bairro: ${city}` : "",
      message ? `Observação: ${message}` : ""
    ].filter(Boolean).join("\n");

    window.open(buildWhatsAppUrl(text), "_blank", "noopener");
  });
};

const setupOpenStatus = () => {
  const status = document.querySelector("[data-open-status]");
  if (!status) return;

  const now = new Date();
  const day = now.getDay(); // domingo = 0, segunda = 1...
  const minutes = now.getHours() * 60 + now.getMinutes();
  const open = 8 * 60;
  const close = 18 * 60;
  const isBusinessDay = day >= 1 && day <= 5;
  const isOpen = isBusinessDay && minutes >= open && minutes < close;

  status.textContent = isOpen ? "Aberto agora" : "Fechado no momento";
  status.classList.toggle("is-closed", !isOpen);
};

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsAppLinks();
  setupHeader();
  setupReveal();
  setupFilters();
  setupLightbox();
  setupLeadForm();
  setupOpenStatus();
});
