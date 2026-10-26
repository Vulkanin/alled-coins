/*
  ALLED COINS — configuração rápida
  1) Troque o valor de WHATSAPP pelo número com código do país e DDD.
  Exemplo: 5511999999999 (somente números, sem +, espaços ou traços).
  2) Publique novamente o site.
*/
const WHATSAPP = "5515998270257"; // SUBSTITUA PELO SEU NÚMERO
const isPlaceholder = !WHATSAPP || WHATSAPP === "5511999999999";

function makeWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
function openWhatsApp(message) {
  if (isPlaceholder) {
    alert("Antes de usar o site, configure seu número de WhatsApp no arquivo script.js. Procure por WHATSAPP e coloque seu número com 55 + DDD + número.");
    return;
  }
  window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
}
document.querySelectorAll("[data-wa]").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp(link.getAttribute("data-wa") || "Olá! Quero atendimento da Alled Coins.");
  });
});
const quantity = document.getElementById("quantity");
function validQuantity() {
  const value = Math.floor(Number(quantity.value));
  if (!Number.isFinite(value) || value < 1) {
    alert("Informe uma quantidade válida de Tibia Coins.");
    quantity.focus();
    return null;
  }
  return value;
}
document.getElementById("calc-buy").addEventListener("click", () => {
  const value = validQuantity();
  if (value !== null) openWhatsApp(`Olá! Quero COMPRAR ${value.toLocaleString("pt-BR")} Tibia Coins pela Alled Coins. Pode me informar a cotação atual e os procedimentos?`);
});
document.getElementById("calc-sell").addEventListener("click", () => {
  const value = validQuantity();
  if (value !== null) openWhatsApp(`Olá! Quero VENDER ${value.toLocaleString("pt-BR")} Tibia Coins para a Alled Coins. Pode me informar a cotação atual e os procedimentos?`);
});
document.getElementById("year").textContent = new Date().getFullYear();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
