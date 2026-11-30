/* =========================================================
   Modo claro / escuro
   O tema é um atributo no <html> (data-tema). O CSS só troca
   as variáveis de cor, então nenhum componente precisa de
   um estilo separado para cada tema.
   ========================================================= */
window.WAVE = window.WAVE || {};

WAVE.tema = {
  aplicar(tema) {
    const html = document.documentElement;
    html.dataset.tema = tema;
    // data-bs-theme faz os componentes do Bootstrap acompanharem
    html.dataset.bsTheme = tema === "escuro" ? "dark" : "light";
    WAVE.salvar("wave-tema", tema);

    const escuro = tema === "escuro";
    document.querySelectorAll("[data-alternar-tema]").forEach((botao) => {
      botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
      const icone = botao.querySelector("i");
      if (icone) icone.className = escuro ? "bi bi-sun" : "bi bi-moon-stars";
    });
  },

  iniciar() {
    this.aplicar(document.documentElement.dataset.tema || "claro");
    document.querySelectorAll("[data-alternar-tema]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const atual = document.documentElement.dataset.tema;
        this.aplicar(atual === "escuro" ? "claro" : "escuro");
      });
    });
  }
};
