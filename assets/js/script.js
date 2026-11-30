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

/* ---------- Modo claro / escuro ----------
   Troca o atributo data-tema no <html> e salva a escolha. */
function salvar(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (e) { /* sem localStorage: a escolha vale só nesta visita */ }
}

function aplicarTema(tema) {
  const html = document.documentElement;
  html.dataset.tema = tema;
  html.dataset.bsTheme = tema === "escuro" ? "dark" : "light";
  salvar("wave-tema", tema);

  // Atualiza o ícone e o texto de todos os botões de tema
  document.querySelectorAll("[data-alternar-tema]").forEach((botao) => {
    const escuro = tema === "escuro";
    botao.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
    botao.querySelector("i").className = escuro ? "bi bi-sun" : "bi bi-moon-stars";
  });
}

function iniciarTema() {
  aplicarTema(document.documentElement.dataset.tema || "claro");
  document.querySelectorAll("[data-alternar-tema]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const atual = document.documentElement.dataset.tema;
      aplicarTema(atual === "escuro" ? "claro" : "escuro");
    });
  });
}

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

/* ---------- Carrossel ----------
   Botão para pausar e retomar a troca automática. */
function iniciarCarrossel() {
  const elemento = document.getElementById("carrossel");
  const botao = document.getElementById("pausar-carrossel");
  if (!elemento || !botao) return;

  const carrossel = bootstrap.Carousel.getOrCreateInstance(elemento);
  let pausado = false;

  botao.addEventListener("click", () => {
    pausado = !pausado;
    if (pausado) {
      carrossel.pause();
    } else {
      carrossel.cycle();
    }
    botao.setAttribute("aria-pressed", pausado);
    botao.querySelector("span").textContent = pausado ? "Continuar" : "Pausar";
    botao.querySelector("i").className = pausado ? "bi bi-play-fill" : "bi bi-pause-fill";
  });
}

/* ---------- Links de contato ----------
   Monta os links a partir do CONFIG, para trocar num lugar só. */
function iniciarContatos() {
  const linkWhats = `https://wa.me/${CONFIG.whatsapp}`;
  ["link-whatsapp", "link-whatsapp-rodape"].forEach((id) => {
    const link = document.getElementById(id);
    if (link) link.href = linkWhats;
  });
  const email = document.getElementById("link-email");
  if (email) {
    email.href = `mailto:${CONFIG.email}`;
    email.textContent = CONFIG.email;
  }
  const insta = document.getElementById("link-instagram");
  if (insta) insta.href = `https://instagram.com/${CONFIG.instagram}`;

  const ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
}

/* ---------- Formulário de contato ----------
   Validação com as classes do Bootstrap, máscara de telefone,
   contador de caracteres e mensagem de sucesso.
   Não há servidor: o pedido segue pelo WhatsApp. */
function iniciarFormulario() {
  const form = document.getElementById("form-contato");
  if (!form) return;

  const telefone = document.getElementById("telefone");
  const mensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador-mensagem");
  const sucesso = document.getElementById("sucesso-contato");

  // Máscara: (61) 99999-9999
  telefone.addEventListener("input", () => {
    let n = telefone.value.replace(/\D/g, "").slice(0, 11);
    if (n.length > 6) {
      n = `(${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`;
    } else if (n.length > 2) {
      n = `(${n.slice(0, 2)}) ${n.slice(2)}`;
    }
    telefone.value = n;
  });

  mensagem.addEventListener("input", () => {
    contador.textContent = `${mensagem.value.length}/500 caracteres`;
  });

  // Botões dos pacotes já escolhem o pacote no formulário
  document.querySelectorAll("[data-pacote]").forEach((botao) => {
    botao.addEventListener("click", () => {
      document.getElementById("pacote").value = botao.dataset.pacote;
    });
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      // Leva o foco ao primeiro campo com erro
      form.querySelector(":invalid").focus();
      return;
    }

    const dados = new FormData(form);
    const texto = `Olá, WAVE! Sou ${dados.get("nome")} (${dados.get("nicho")}). ` +
      `Pacote: ${dados.get("pacote") || "ainda não sei"}. ${dados.get("mensagem")}`;
    const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`;

    sucesso.innerHTML = `<strong>Obrigado, ${dados.get("nome").split(" ")[0]}!</strong> ` +
      `Recebemos seus dados. Se preferir, <a href="${link}" target="_blank" rel="noopener">` +
      `envie direto pelo WhatsApp</a>.`;
    sucesso.classList.remove("d-none");
    sucesso.focus();

    form.reset();
    form.classList.remove("was-validated");
    contador.textContent = "0/500 caracteres";
  });
}

/* ---------- Botão voltar ao topo ---------- */
function iniciarVoltarTopo() {
  const botao = document.getElementById("voltar-topo");
  if (!botao) return;
  window.addEventListener("scroll", () => {
    botao.classList.toggle("visivel", window.scrollY > 600);
  });
}

/* ---------- Inicialização ----------
   Chama todas as funções quando a página termina de carregar. */
document.addEventListener("DOMContentLoaded", () => {
  iniciarTema();
  iniciarBusca();
  iniciarCarrossel();
  iniciarContatos();
  iniciarFormulario();
  iniciarVoltarTopo();
});
