/* =========================================================
   Formulário de contato
   O site não tem servidor. Em vez de fingir que a mensagem
   foi recebida, o formulário valida os dados, monta a
   mensagem e abre o WhatsApp com ela pronta: o envio de
   verdade acontece lá, e a tela diz isso com clareza.
   ========================================================= */
window.WAVE = window.WAVE || {};

WAVE.formulario = {
  // (61) 99999-9999 enquanto a pessoa digita
  mascararTelefone(valor) {
    let n = valor.replace(/\D/g, "").slice(0, 11);
    if (n.length > 6) return `(${n.slice(0, 2)}) ${n.slice(2, n.length - 4)}-${n.slice(-4)}`;
    if (n.length > 2) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
    return n;
  },

  montarMensagem(dados) {
    const linhas = [
      `Olá, WAVE! Meu nome é ${dados.get("nome")}.`,
      `Ramo: ${dados.get("nicho")}.`,
      `Pacote: ${dados.get("pacote") || "ainda não sei"}.`,
      `WhatsApp: ${dados.get("telefone")} | E-mail: ${dados.get("email")}`
    ];
    if (dados.get("mensagem")) linhas.push(dados.get("mensagem"));
    return linhas.join("\n");
  },

  iniciar() {
    const form = document.getElementById("form-contato");
    if (!form) return;

    const telefone = document.getElementById("telefone");
    const mensagem = document.getElementById("mensagem");
    const contador = document.getElementById("contador-mensagem");
    const aviso = document.getElementById("sucesso-contato");

    telefone.addEventListener("input", () => {
      telefone.value = this.mascararTelefone(telefone.value);
    });

    mensagem.addEventListener("input", () => {
      contador.textContent = `${mensagem.value.length}/500 caracteres`;
    });

    // Os botões dos pacotes já deixam o pacote escolhido no formulário
    document.querySelectorAll("[data-pacote]").forEach((botao) => {
      botao.addEventListener("click", () => {
        document.getElementById("pacote").value = botao.dataset.pacote;
      });
    });

    form.addEventListener("submit", (evento) => {
      evento.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        form.querySelector(":invalid").focus();
        return;
      }

      const dados = new FormData(form);
      const link = WAVE.linkWhatsapp(this.montarMensagem(dados));
      const janela = window.open(link, "_blank", "noopener");

      // Se o navegador bloquear a nova aba, o link fica na tela
      aviso.innerHTML = janela
        ? `<strong>WhatsApp aberto em outra aba.</strong> Sua mensagem já está escrita: é só tocar em enviar.`
        : `<strong>Mensagem pronta.</strong> <a href="${link}" target="_blank" rel="noopener">Abrir o WhatsApp para enviar</a>.`;
      aviso.classList.remove("d-none");
      aviso.focus();

      form.reset();
      form.classList.remove("was-validated");
      contador.textContent = "0/500 caracteres";
    });
  }
};
