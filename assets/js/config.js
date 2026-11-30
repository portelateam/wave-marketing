/* =========================================================
   WAVE Marketing — configurações e utilidades compartilhadas
   Todos os módulos ficam dentro do objeto WAVE, para não
   espalhar variáveis no escopo global da página.
   ========================================================= */
window.WAVE = window.WAVE || {};

// Contatos num lugar só. Os valores ainda são provisórios.
WAVE.config = {
  whatsapp: "5561900000000",
  email: "contato@wavemarketing.com.br",
  instagram: "wavemarketing.df"
};

// O navegador pode bloquear o localStorage (modo anônimo de alguns
// navegadores, configurações de privacidade). Sem o try/catch o site
// inteiro pararia de funcionar; assim a preferência só não fica salva.
WAVE.salvar = function (chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch (e) { /* segue sem salvar */ }
};

WAVE.ler = function (chave) {
  try {
    return localStorage.getItem(chave);
  } catch (e) {
    return null;
  }
};

// Link do WhatsApp com mensagem opcional já escrita
WAVE.linkWhatsapp = function (mensagem) {
  const base = `https://wa.me/${WAVE.config.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
};
