/* =========================================================
   Carrossel
   Botão de pausar (WCAG 2.2.2: conteúdo que se move sozinho
   precisa poder ser parado) e respeito à opção de reduzir
   animações.
   ========================================================= */
window.WAVE = window.WAVE || {};

WAVE.carrossel = {
  pausado: false,

  atualizarBotao() {
    this.botao.setAttribute("aria-pressed", this.pausado);
    this.botao.querySelector("span").textContent = this.pausado ? "Continuar" : "Pausar";
    this.botao.querySelector("i").className = this.pausado ? "bi bi-play-fill" : "bi bi-pause-fill";
  },

  respeitarMovimento() {
    if (!this.instancia) return;
    if (document.documentElement.dataset.animacao === "sim") {
      this.pausado = true;
      this.instancia.pause();
      this.atualizarBotao();
    }
  },

  iniciar() {
    const elemento = document.getElementById("carrossel");
    this.botao = document.getElementById("pausar-carrossel");
    if (!elemento || !this.botao) return;

    this.instancia = bootstrap.Carousel.getOrCreateInstance(elemento);
    this.botao.addEventListener("click", () => {
      this.pausado = !this.pausado;
      this.pausado ? this.instancia.pause() : this.instancia.cycle();
      this.atualizarBotao();
    });
    this.respeitarMovimento();
  }
};
