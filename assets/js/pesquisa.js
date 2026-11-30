/* =========================================================
   Abas de pesquisa
   Filtra os itens das três abas ao mesmo tempo e mostra
   quantos sobraram em cada uma.
   ========================================================= */
window.WAVE = window.WAVE || {};

WAVE.pesquisa = {
  paineis: ["painel-servicos", "painel-nichos", "painel-duvidas"],

  // Tira os acentos para "imobiliaria" achar "Imobiliárias": quem
  // digita no celular raramente acentua.
  normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  },

  filtrar() {
    const termo = this.normalizar(this.campo.value.trim());
    let total = 0;

    this.paineis.forEach((id) => {
      let visiveis = 0;
      document.querySelectorAll(`#${id} .item-busca`).forEach((item) => {
        const texto = this.normalizar(item.dataset.busca + " " + item.textContent);
        const combina = termo === "" || texto.includes(termo);
        item.classList.toggle("d-none", !combina);
        if (combina) visiveis++;
      });
      const contador = document.querySelector(`[data-contador="${id}"]`);
      if (contador) contador.textContent = visiveis;
      total += visiveis;
    });

    // Se a aba aberta ficou vazia, abre a primeira que tem resultado
    const abaAtiva = document.querySelector(".tab-pane.active");
    if (termo && abaAtiva && !abaAtiva.querySelector(".item-busca:not(.d-none)")) {
      const comResultado = this.paineis.find((id) =>
        document.querySelector(`#${id} .item-busca:not(.d-none)`));
      if (comResultado) {
        bootstrap.Tab.getOrCreateInstance(document.querySelector(`[data-bs-target="#${comResultado}"]`)).show();
      }
    }

    this.semResultado.classList.toggle("d-none", total > 0);
    this.resultado.textContent = termo === ""
      ? ""
      : `${total} ${total === 1 ? "resultado" : "resultados"} para "${this.campo.value.trim()}".`;
  },

  iniciar() {
    this.campo = document.getElementById("campo-busca");
    if (!this.campo) return;
    this.resultado = document.getElementById("resultado-busca");
    this.semResultado = document.getElementById("sem-resultado");

    this.campo.addEventListener("input", () => this.filtrar());

    // Sugestões prontas: preenchem a busca com um clique
    document.querySelectorAll("[data-sugestao]").forEach((botao) => {
      botao.addEventListener("click", () => {
        this.campo.value = botao.dataset.sugestao;
        this.filtrar();
        this.campo.focus();
      });
    });

    this.filtrar();
  }
};
