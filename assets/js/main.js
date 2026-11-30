/* =========================================================
   WAVE Marketing — ponto de entrada
   Cada módulo confere se os elementos dele existem antes de
   agir, então este mesmo arquivo serve para as duas páginas.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // A página de login não carrega todos os módulos, por isso
  // cada um só é iniciado se o arquivo dele estiver na página.
  ["tema", "acessibilidade", "pesquisa", "carrossel", "formulario"].forEach((modulo) => {
    if (WAVE[modulo]) WAVE[modulo].iniciar();
  });

  // Links de contato saem do WAVE.config
  document.querySelectorAll("[data-link-whatsapp]").forEach((a) => (a.href = WAVE.linkWhatsapp()));
  document.querySelectorAll("[data-link-email]").forEach((a) => {
    a.href = `mailto:${WAVE.config.email}`;
    if (!a.textContent.trim()) a.textContent = WAVE.config.email;
  });
  document.querySelectorAll("[data-link-instagram]").forEach((a) => (a.href = `https://instagram.com/${WAVE.config.instagram}`));
  document.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Botão de voltar ao topo aparece depois de rolar um pouco
  const topo = document.getElementById("voltar-topo");
  if (topo) {
    window.addEventListener("scroll", () => topo.classList.toggle("visivel", window.scrollY > 600), { passive: true });
  }
});
