// 🌗 DARK/LIGHT MODE TOGGLE + AUTO DETECT
document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("theme-toggle");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
    if (prefersDark) {
      document.body.classList.add("dark-mode");
      toggleBtn.textContent = "☀️";
    }
  
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      toggleBtn.textContent = document.body.classList.contains("dark-mode")
        ? "☀️"
        : "🌙";
    });
  });
  
  // 🌀 SMOOTH REVEAL ANIMATION
  const sections = document.querySelectorAll("section");
  
  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    const triggerTop = window.innerHeight * 0.1;
  
    sections.forEach((section, i) => {
      const rect = section.getBoundingClientRect();
      if (rect.top < triggerBottom && rect.bottom > triggerTop) {
        setTimeout(() => section.classList.add("show"), i * 100);
      } else {
        section.classList.remove("show");
      }
    });
  }
  
  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);
  
  // 🧩 SHOW MORE / SHOW LESS
  document.addEventListener("DOMContentLoaded", () => {
    const showMoreBtn = document.getElementById("show-more-btn");
    const moreText = document.getElementById("more-text");
    if (!showMoreBtn || !moreText) return;
  
    showMoreBtn.addEventListener("click", () => {
      const expanded = moreText.classList.toggle("show");
      showMoreBtn.textContent = expanded ? "Show Less" : "Show More";
    });
  });
  
  // 💻 SKILL BARS ANIMATION
  function animateSkills() {
    const triggerBottom = window.innerHeight * 0.85;
    const skillBars = document.querySelectorAll(".progress");
  
    skillBars.forEach((bar) => {
      const rect = bar.getBoundingClientRect();
      const value = bar.getAttribute("data-progress");
  
      if (rect.top < triggerBottom) {
        // Smooth animation fill
        requestAnimationFrame(() => {
          bar.style.transition = "width 1.5s ease-out";
          bar.style.width = value + "%";
        });
      } else {
        bar.style.width = "0";
      }
    });
  }
  
  window.addEventListener("scroll", animateSkills);
  window.addEventListener("load", animateSkills);
  
  // 🌊 PARALLAX EFFECT
  window.addEventListener("scroll", () => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const offset = window.scrollY * 0.4;
    hero.style.backgroundPositionY = `${offset}px`;
  });
  
  // 📄 DOWNLOAD CLEAN PDF
  function downloadCV() {
    // clone content only (avoid fixed navbar / parallax)
    const mainContent = document.querySelector("body").cloneNode(true);
  
    // remove animations / hidden effects for clean print
    mainContent.querySelectorAll("section").forEach((s) => {
      s.classList.add("show");
    });
  
    const container = document.createElement("div");
    container.style.background = "#ffffff";
    container.style.color = "#000";
    container.style.fontFamily = "Inter, sans-serif";
    container.appendChild(mainContent);
  
    document.body.appendChild(container);
  
    const opt = {
      margin: 0.3,
      filename: "Afiq-Firdaus-CV.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: {
        scale: 3,
        useCORS: true,
        logging: false,
        windowWidth: document.documentElement.scrollWidth,
        windowHeight: document.documentElement.scrollHeight,
      },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
  
    html2pdf()
      .set(opt)
      .from(container)
      .save()
      .then(() => {
        document.body.removeChild(container);
      });
  }
  