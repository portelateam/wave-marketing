/* =========================================================
   WAVE Marketing — script principal
   Cada parte do site tem sua função, chamada no final.
   ========================================================= */

// Configurações do site (contatos provisórios: trocar pelos reais)
const CONFIG = {
  whatsapp: "5561900000000",
  email: "contato@wavemarketing.com.br",
  instagram: "wavemarketing.df"
};

/* ---------- Abas de pesquisa ----------
   Ao digitar, esconde os itens que não têm o termo
   e atualiza o contador de cada aba. */
function iniciarBusca() {
  const campo = document.getElementById("campo-busca");
  if (!campo) return;

  const paineis = ["painel-servicos", "painel-nichos", "painel-duvidas"];
  const resultado = document.getElementById("resultado-busca");
  const semResultado = document.getElementById("sem-resultado");

  // Remove acentos para "imobiliaria" achar "imobiliária"
  const normalizar = (texto) =>
    texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

  function filtrar() {
    const termo = normalizar(campo.value.trim());
    let total = 0;

    paineis.forEach((id) => {
      const itens = document.querySelectorAll(`#${id} .item-busca`);
      let visiveis = 0;

      itens.forEach((item) => {
        const texto = normalizar(item.dataset.busca + " " + item.textContent);
        const combina = termo === "" || texto.includes(termo);
        item.classList.toggle("d-none", !combina);
        if (combina) visiveis++;
      });

      document.querySelector(`[data-contador="${id}"]`).textContent = visiveis;
      total += visiveis;
    });

    semResultado.classList.toggle("d-none", total > 0);
    resultado.textContent = termo === ""
      ? ""
      : `${total} resultado(s) para "${campo.value.trim()}".`;
  }

  campo.addEventListener("input", filtrar);
  filtrar(); // preenche os contadores ao abrir a página
}
