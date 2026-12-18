// Troque o número abaixo pelo WhatsApp oficial da REUELCAR (com DDI 55 + DDD + número)
const WHATSAPP_NUMBER = "5551999999999";
const WHATSAPP_MESSAGE =
  "Olá! Vim pelo site da REUELCAR Estética Automotiva e gostaria de um orçamento.";

const whatsUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

document.querySelectorAll(".js-whats").forEach((link) => {
  link.setAttribute("href", whatsUrl);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});

const anoEl = document.getElementById("ano");
if (anoEl) {
  anoEl.textContent = new Date().getFullYear();
}