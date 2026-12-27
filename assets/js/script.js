document.addEventListener("DOMContentLoaded", () => {
  // Inicializa os ícones Lucide
  if (window.lucide) {
    lucide.createIcons();
  }

  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const fabTop = document.getElementById("fabTop");
  const navLinks = document.querySelectorAll(".nav-link-pill");
  const sections = document.querySelectorAll("section[id]");

  // 1. Efeito no Header e botão flutuante ao rolar a página
  const handleScroll = () => {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 50);
    fabTop.classList.toggle("visible", scrollY > 360);

    // Marca automaticamente no menu a seção visível (Venda / Aluguel)
    let currentSection = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSection = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${currentSection}`
      );
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Menu Mobile (abrir / fechar)
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Fecha o menu mobile ao clicar em qualquer link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. Botão flutuante Voltar ao Topo
  fabTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // 4. Animação de entrada suave (Reveal on Scroll) com IntersectionObserver
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("is-visible");
          }, index * 60);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
});
