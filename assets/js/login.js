/* =========================================================
   WAVE Marketing — página de login (demonstração)
   Não existe back-end: o login só valida o formulário
   e guarda o e-mail no navegador para simular a sessão.
   Em um site real, a senha seria conferida no servidor.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-login");
  const email = document.getElementById("login-email");
  const senha = document.getElementById("login-senha");
  const botaoOlho = document.getElementById("mostrar-senha");
  const lembrar = document.getElementById("lembrar");
  const erro = document.getElementById("erro-login");
  const blocoLogin = document.getElementById("bloco-login");
  const blocoLogado = document.getElementById("bloco-logado");

  // Guarda só o e-mail (nunca a senha). Com "lembrar", fica salvo
  // no localStorage; sem, só até fechar a aba (sessionStorage).
  function guardarUsuario(valor, permanente) {
    try {
      const armazenamento = permanente ? localStorage : sessionStorage;
      armazenamento.setItem("wave-usuario", valor);
    } catch (e) { /* sem armazenamento: a sessão vale só nesta tela */ }
  }

  function lerUsuario() {
    try {
      return localStorage.getItem("wave-usuario") || sessionStorage.getItem("wave-usuario");
    } catch (e) {
      return null;
    }
  }

  function apagarUsuario() {
    try {
      localStorage.removeItem("wave-usuario");
      sessionStorage.removeItem("wave-usuario");
    } catch (e) { /* nada a apagar */ }
  }

  function mostrarLogado(usuario) {
    document.getElementById("usuario-logado").textContent = usuario;
    blocoLogin.classList.add("d-none");
    blocoLogado.classList.remove("d-none");
    blocoLogado.focus();
  }

  // Mostrar / esconder a senha
  botaoOlho.addEventListener("click", () => {
    const visivel = senha.type === "text";
    senha.type = visivel ? "password" : "text";
    botaoOlho.setAttribute("aria-pressed", !visivel);
    botaoOlho.setAttribute("aria-label", visivel ? "Mostrar senha" : "Esconder senha");
    botaoOlho.querySelector("i").className = visivel ? "bi bi-eye" : "bi bi-eye-slash";
  });

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    erro.classList.add("d-none");

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      erro.textContent = "Confira os campos destacados.";
      erro.classList.remove("d-none");
      form.querySelector(":invalid").focus();
      return;
    }

    guardarUsuario(email.value.trim(), lembrar.checked);
    form.reset();
    form.classList.remove("was-validated");
    mostrarLogado(lerUsuario() || email.value.trim());
  });

  document.getElementById("sair").addEventListener("click", () => {
    apagarUsuario();
    blocoLogado.classList.add("d-none");
    blocoLogin.classList.remove("d-none");
    email.focus();
  });

  // Se já entrou antes, abre direto no painel
  const usuario = lerUsuario();
  if (usuario) mostrarLogado(usuario);
});
