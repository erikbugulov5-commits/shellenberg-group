// Контактные данные Shellenberg Group
const WHATSAPP_NUMBER = "77055588694";
const COMPANY_EMAIL = "erikbugulov5@gmail.com";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.textContent = opened ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

document.querySelectorAll("[data-product]").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("product").value = link.dataset.product;
  });
});

document.getElementById("requestForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const product = document.getElementById("product").value;
  const comment = document.getElementById("comment").value.trim();
  const status = document.getElementById("formStatus");

  const message = [
    "Здравствуйте! Новая заявка с сайта Shellenberg Group.",
    `Имя: ${name}`,
    `Телефон клиента: ${phone}`,
    `Интересует: ${product}`,
    `Комментарий: ${comment || "не указан"}`
  ].join("\n");

  if (!WHATSAPP_NUMBER) {
    status.textContent = `Не задан номер WhatsApp. Вы можете отправить заявку на ${COMPANY_EMAIL}.`;
    return;
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (opened) {
    status.textContent = "Заявка подготовлена в WhatsApp. Проверьте сообщение и нажмите «Отправить».";
  } else {
    status.innerHTML = `Браузер заблокировал новое окно. <a href="${whatsappUrl}" target="_blank" rel="noopener">Нажмите здесь, чтобы открыть WhatsApp</a>.`;
  }
});
