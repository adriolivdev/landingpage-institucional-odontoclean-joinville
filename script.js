/* =====================================================================
   OdontoClean — script.js  (Vanilla JS ES6)
   Feito por Aura Growth
   --------------------------------------------------------------------
   CONFIGURAÇÃO RÁPIDA (ALTERE AQUI):
===================================================================== */
const CONFIG = {
  // Número no formato internacional, só dígitos: 55 (Brasil) + DDD + número
  whatsapp: "5547988091287",
  // Mensagem padrão — deixa claro que o lead veio do site (rastreamento de origem)
  msgPadrao: "Olá! Vim pelo site da Odontoclean e gostaria de agendar uma avaliação.",
  // Segundos até o balão do WhatsApp aparecer
  delayBalao: 4
};

/* ------------------- Utilitário: link do WhatsApp ------------------- */
function linkWhats(texto) {
  const msg = encodeURIComponent(texto || CONFIG.msgPadrao);
  return `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
}

/* =====================================================================
   1. HEADER FIXO — muda ao rolar
===================================================================== */
const header = document.getElementById("header");
const onScrollHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 40);
};
window.addEventListener("scroll", onScrollHeader, { passive: true });
onScrollHeader();

/* =====================================================================
   2. MENU MOBILE
===================================================================== */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

const toggleMenu = (forceClose = false) => {
  const isOpen = forceClose ? false : !nav.classList.contains("is-open");
  nav.classList.toggle("is-open", isOpen);
  navToggle.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  document.body.style.overflow = isOpen ? "hidden" : "";
};

navToggle.addEventListener("click", () => toggleMenu());
// Fecha ao clicar em um link do menu
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => toggleMenu(true))
);
// Fecha com ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(true);
});

/* =====================================================================
   3. SCROLL SUAVE com compensação do header fixo
===================================================================== */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    if (id.length < 2) return;
    const alvo = document.querySelector(id);
    if (!alvo) return;
    e.preventDefault();
    const top = alvo.getBoundingClientRect().top + window.scrollY - 74;
    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* =====================================================================
   4. ANIMAÇÃO DE REVELAÇÃO (IntersectionObserver)
===================================================================== */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

/* =====================================================================
   5. CONTADOR ANIMADO (faixa de confiança)
===================================================================== */
const counters = document.querySelectorAll("[data-count]");
const animarContador = (el) => {
  const alvo = parseInt(el.dataset.count, 10);
  const sufixo = el.dataset.suffix || "";
  const duracao = 1600;
  const inicio = performance.now();
  const step = (agora) => {
    const p = Math.min((agora - inicio) / duracao, 1);
    const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
    const valor = Math.floor(eased * alvo);
    el.textContent = valor.toLocaleString("pt-BR") + sufixo;
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = alvo.toLocaleString("pt-BR") + sufixo;
  };
  requestAnimationFrame(step);
};
if (counters.length && "IntersectionObserver" in window) {
  const ioC = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animarContador(entry.target);
          ioC.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => ioC.observe(el));
}

/* =====================================================================
   6. FORMULÁRIO → WHATSAPP  (sem back-end, ideal p/ GitHub Pages)
   Monta a mensagem com os dados e abre o WhatsApp já preenchido.
===================================================================== */
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = form.nome.value.trim();
    const tel = form.telefone.value.trim();
    const assunto = form.assunto.value;
    const mensagem = form.mensagem.value.trim();

    if (!nome || !tel) {
      note.textContent = "Por favor, preencha nome e WhatsApp.";
      return;
    }

    let texto = `Olá! Vim pelo site da Odontoclean.%0A%0A`;
    texto += `*Nome:* ${nome}%0A`;
    texto += `*WhatsApp:* ${tel}%0A`;
    texto += `*Interesse:* ${assunto}`;
    if (mensagem) texto += `%0A*Mensagem:* ${mensagem}`;

    note.textContent = "Abrindo o WhatsApp...";
    window.open(`https://wa.me/${CONFIG.whatsapp}?text=${texto}`, "_blank", "noopener");
    form.reset();
    setTimeout(() => (note.textContent = ""), 4000);
  });
}

/* =====================================================================
   7. BALÃO DO WHATSAPP (aparece após alguns segundos)
===================================================================== */
const bubble = document.getElementById("waBubble");
const waClose = document.getElementById("waClose");
if (bubble) {
  const timer = setTimeout(() => bubble.classList.add("is-visible"), CONFIG.delayBalao * 1000);
  waClose.addEventListener("click", () => {
    bubble.classList.remove("is-visible");
    clearTimeout(timer);
  });
}

/* =====================================================================
   8. BOTÃO VOLTAR AO TOPO
===================================================================== */
const toTop = document.getElementById("toTop");
const onScrollTop = () => toTop.classList.toggle("is-visible", window.scrollY > 600);
window.addEventListener("scroll", onScrollTop, { passive: true });
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
onScrollTop();

/* =====================================================================
   9. GARANTIR LINKS DO WHATSAPP CONSISTENTES
   (caso você troque o número em CONFIG, todos os links wa.me se ajustam)
===================================================================== */
document.querySelectorAll('a[href*="wa.me/"]').forEach((a) => {
  const url = new URL(a.href);
  const texto = url.searchParams.get("text");
  a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto || CONFIG.msgPadrao)}`;
});

/* =====================================================================
   10. ANO ATUAL NO RODAPÉ
===================================================================== */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =====================================================================
   11. CARROSSEL (hero + história)  — slides automáticos
   Funciona com qualquer elemento .carousel na página.
   data-interval define o tempo (ms) entre os slides.
===================================================================== */
function initCarousel(root) {
  const track = root.querySelector(".carousel__track");
  const slides = Array.from(root.querySelectorAll(".carousel__slide"));
  const prev = root.querySelector(".carousel__prev");
  const next = root.querySelector(".carousel__next");
  const dotsWrap = root.querySelector(".carousel__dots");
  const total = slides.length;
  if (total <= 1) {
    if (prev) prev.style.display = "none";
    if (next) next.style.display = "none";
    return;
  }

  const intervalo = parseInt(root.dataset.interval, 10) || 4500;
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0;
  let timer = null;

  // Cria os indicadores (bolinhas)
  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.className = "carousel__dot";
    b.type = "button";
    b.setAttribute("aria-label", `Ir para a imagem ${i + 1}`);
    b.addEventListener("click", () => irPara(i, true));
    dotsWrap.appendChild(b);
    return b;
  });

  const atualizar = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
  };
  const irPara = (i, manual) => {
    index = (i + total) % total;
    atualizar();
    if (manual) reiniciar();
  };
  const proximo = () => irPara(index + 1);

  const iniciar = () => { if (!semMovimento) timer = setInterval(proximo, intervalo); };
  const parar = () => clearInterval(timer);
  const reiniciar = () => { parar(); iniciar(); };

  if (prev) prev.addEventListener("click", () => irPara(index - 1, true));
  if (next) next.addEventListener("click", () => irPara(index + 1, true));
  root.addEventListener("mouseenter", parar);
  root.addEventListener("mouseleave", iniciar);

  // Deslizar com o dedo (touch)
  let x0 = null;
  track.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; parar(); }, { passive: true });
  track.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) irPara(index + (dx < 0 ? 1 : -1), true);
    x0 = null;
    iniciar();
  });

  atualizar();
  iniciar();
}
document.querySelectorAll(".carousel").forEach(initCarousel);