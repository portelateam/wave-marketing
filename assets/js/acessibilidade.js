/* =========================================================
   Painel de acessibilidade
   Cada opção liga/desliga vira um atributo no <html>
   (ex.: data-contraste="sim") e o CSS faz o resto.
   O tamanho do texto muda a variável --tamanho-base; como o
   site inteiro usa rem, tudo cresce junto.
   ========================================================= */
window.WAVE = window.WAVE || {};

WAVE.acessibilidade = {
  // Passos do tamanho do texto. 200% fica para o zoom do navegador.
  tamanhos: [90, 100, 115, 130, 150],
  tamanho: 100,

  aplicarFonte(tamanho) {
    this.tamanho = tamanho;
    document.documentElement.style.setProperty("--tamanho-base", tamanho + "%");
    const rotulo = document.getElementById("tamanho-atual");
    if (rotulo) rotulo.textContent = tamanho + "%";
    WAVE.salvar("wave-fonte", tamanho);
  },

  aplicarOpcao(opcao, ligada) {
    document.documentElement.dataset[opcao] = ligada ? "sim" : "nao";
    const chave = document.querySelector(`[data-opcao="${opcao}"]`);
    if (chave) chave.checked = ligada;
    WAVE.salvar("wave-" + opcao, ligada ? "sim" : "nao");
  },

  iniciar() {
    this.aplicarFonte(parseInt(WAVE.ler("wave-fonte"), 10) || 100);

    document.querySelectorAll("[data-fonte]").forEach((botao) => {
      botao.addEventListener("click", () => {
        const passo = parseInt(botao.dataset.fonte, 10);
        if (passo === 0) return this.aplicarFonte(100);
        const i = this.tamanhos.indexOf(this.tamanho) + passo;
        const limite = Math.min(Math.max(i, 0), this.tamanhos.length - 1);
        this.aplicarFonte(this.tamanhos[limite]);
      });
    });

    // Se o sistema já pede menos movimento, a opção começa ligada
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("[data-opcao]").forEach((chave) => {
      const opcao = chave.dataset.opcao;
      const salvo = WAVE.ler("wave-" + opcao);
      const padrao = opcao === "animacao" && menosMovimento;
      this.aplicarOpcao(opcao, salvo ? salvo === "sim" : padrao);
      chave.addEventListener("change", () => {
        this.aplicarOpcao(opcao, chave.checked);
        if (opcao === "animacao" && WAVE.carrossel) WAVE.carrossel.respeitarMovimento();
      });
    });

    const restaurar = document.getElementById("restaurar-acessibilidade");
    if (restaurar) {
      restaurar.addEventListener("click", () => {
        this.aplicarFonte(100);
        document.querySelectorAll("[data-opcao]").forEach((chave) => this.aplicarOpcao(chave.dataset.opcao, false));
        WAVE.tema.aplicar("claro");
      });
    }
  }
};
