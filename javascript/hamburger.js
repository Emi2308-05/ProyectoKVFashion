document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector("header .brand-section .hmb-button");
  const mainNav = document.querySelector("header nav");
  const breakpoint = 768;

  if (menuButton && mainNav) {
    menuButton.setAttribute("role", "button");
    menuButton.setAttribute("tabindex", "0");
    menuButton.setAttribute("aria-label", "Abrir menú de navegación");
    menuButton.setAttribute("aria-expanded", "false");

    const setMenuState = (open) => {
      mainNav.classList.toggle("hidden", !open);
      menuButton.setAttribute("aria-expanded", String(open));
    };

    const toggleMenu = () => {
      const isCurrentlyHidden = mainNav.classList.contains("hidden");
      setMenuState(isCurrentlyHidden);
    };

    menuButton.addEventListener("click", toggleMenu);

    menuButton.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
      }
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < breakpoint) {
          setMenuState(false);
        }
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= breakpoint) {
        mainNav.classList.remove("hidden");
        menuButton.setAttribute("aria-expanded", "true");
      } else {
        mainNav.classList.add("hidden");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Soporte básico para el formulario de contacto (contacto.html)
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nombre = contactForm.querySelector("#txtNombre")?.value.trim() || "";
      const asunto = contactForm.querySelector("#cmbAsunto")?.selectedOptions[0]?.text || "consulta";
      const mensaje = contactForm.querySelector("#txtMensaje")?.value.trim() || "";

      if (!nombre || !mensaje) {
        alert("Por favor completa tu nombre y tu mensaje antes de enviar.");
        return;
      }

      alert(
        `Gracias, ${nombre}. Tu consulta sobre "${asunto}" quedó lista para enviarse a KVFashion por WhatsApp (+504 8810-7928) o redes sociales.`
      );
      contactForm.reset();
    });
  }
});