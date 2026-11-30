/* Roda no <head>, antes do CSS ser aplicado.
   Usa o tema salvo; se não houver, segue o sistema do usuário. */
(function () {
  let tema = null;
  try {
    tema = localStorage.getItem("wave-tema");
  } catch (e) { /* navegador sem localStorage: segue sem salvar */ }
  if (!tema) {
    tema = window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
  }
  document.documentElement.dataset.tema = tema;
  document.documentElement.dataset.bsTheme = tema === "escuro" ? "dark" : "light";
})();
