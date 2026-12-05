// ===== MENU DO CELULAR =====
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

botaoMenu.addEventListener("click", () => {
    menu.classList.toggle("aberto");

    const estaAberto = menu.classList.contains("aberto");
    botaoMenu.setAttribute("aria-expanded", estaAberto);
});

// Fecha o menu quando o usuário clica em algum link
const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("aberto");
        botaoMenu.setAttribute("aria-expanded", false);
    });
});

// ===== ANO AUTOMÁTICO NO RODAPÉ =====
document.querySelector("#ano").textContent = new Date().getFullYear();