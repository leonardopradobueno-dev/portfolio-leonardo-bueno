// =========================================================
// INTERAÇÕES DO PORTFÓLIO
// JavaScript puro: menu, tema e validação do formulário.
// =========================================================

const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const themeToggle = document.querySelector("#themeToggle");
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

// Menu mobile: abre e fecha sem recarregar a página.
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

// Ao escolher uma seção no celular, o menu é fechado.
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});

// Tema claro/escuro com persistência no navegador.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☀" : "☾";
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

// Validação e simulação de envio do formulário.
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    formMessage.className = "form-message";

    if (!name || !email || !message) {
        formMessage.textContent = "Preencha todos os campos antes de enviar.";
        formMessage.classList.add("error");
        return;
    }

    // Expressão simples para conferir o formato básico do e-mail.
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formMessage.textContent = "Digite um e-mail válido, como voce@exemplo.com.";
        formMessage.classList.add("error");
        return;
    }

    formMessage.textContent = "Mensagem enviada com sucesso! (Simulação)";
    formMessage.classList.add("success");
    contactForm.reset();
});
