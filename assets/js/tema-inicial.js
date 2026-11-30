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

/* Também aplica cedo as opções salvas do painel de acessibilidade */
(function () {
  const html = document.documentElement;
  try {
    const fonte = localStorage.getItem("wave-fonte");
    if (fonte) html.style.setProperty("--tamanho-base", fonte + "%");
    ["contraste", "links", "espaco", "animacao"].forEach((opcao) => {
      const valor = localStorage.getItem("wave-" + opcao);
      if (valor) html.dataset[opcao] = valor;
    });
  } catch (e) { /* sem localStorage */ }
})();
