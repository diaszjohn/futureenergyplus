const WHATSAPP_NUMBER = "558694566106";

// --- Hero com coreografia de scroll (Antes -> Depois com clip-path) ---
const heroScroll = document.getElementById("topo");

function updateHeroOnScroll() {
  const rect = heroScroll.getBoundingClientRect();
  const scrollable = heroScroll.offsetHeight - window.innerHeight;
  const hp = Math.min(1, Math.max(0, -rect.top / scrollable));
  heroScroll.style.setProperty("--hp", hp.toFixed(4));
}

// --- Fatura sticky Vermelha -> Azul com scroll-scrubbing contínuo ---
const sustoSection = document.getElementById("susto");
const billStamp = document.getElementById("billStamp");
const billValue = document.getElementById("billValue");
const billNote = document.getElementById("billNote");
const billBars = document.querySelectorAll("#billBars i");

const barStart = [82, 94, 88, 96, 91, 100];
const barEnd   = [26, 22, 24, 20, 23, 19];

function updateBillOnScroll() {
  const rect = sustoSection.getBoundingClientRect();
  const scrollable = sustoSection.offsetHeight - window.innerHeight;
  const p = Math.min(1, Math.max(0, -rect.top / scrollable));

  sustoSection.style.setProperty("--p", p.toFixed(4));

  const currentVal = 1850 - (1850 - 370) * p;
  billValue.textContent = currentVal.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  }) + (p > 0.7 ? "*" : "");

  billBars.forEach((bar, i) => {
    const h = barStart[i] + (barEnd[i] - barStart[i]) * p;
    bar.style.height = `${h.toFixed(1)}%`;
  });

  if (p >= 0.5) {
    billStamp.textContent = "COM SOLAR";
    billNote.textContent = "Estimativa ilustrativa com geração própria (considerando encargos mínimos/Fio B/CIP). Não é promessa de fatura zerada.";
  } else {
    billStamp.textContent = "CHEGOU";
    billNote.textContent = "Cenário sem geração própria. Os valores exibidos são estimativas ilustrativas.";
  }
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    requestAnimationFrame(() => {
      updateHeroOnScroll();
      updateBillOnScroll();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });

updateHeroOnScroll();
updateBillOnScroll();

// --- Deck de 4 passos (clique + arraste) ---
const stepsData = [
  {
    num: "01",
    title: "Análise da fatura",
    desc: "A gente lê o seu consumo real, analisa o perfil de uso e estima o sistema ideal para o seu imóvel antes de falar em preço.",
    tags: ["Leitura de kWh", "Estimativa clara"],
    stat: "Sem compromisso"
  },
  {
    num: "02",
    title: "Projeto e engenharia",
    desc: "Dimensionamento técnico dos módulos, inversores Tier 1 e proteções elétricas com emissão de ART.",
    tags: ["Engenharia elétrica", "ART inclusa"],
    stat: "Sob medida"
  },
  {
    num: "03",
    title: "Instalação limpa",
    desc: "Equipe própria, estrutura adequada ao telhado ou solo e acabamento organizado do inversor ao quadro.",
    tags: ["Equipe própria", "Acabamento limpo"],
    stat: "Padrão técnico"
  },
  {
    num: "04",
    title: "Homologação na rede",
    desc: "Cuidamos do protocolo junto à concessionária até a vistoria e troca do medidor para liberar a compensação.",
    tags: ["Protocolo completo", "Vistoria final"],
    stat: "Ponta a ponta"
  }
];

let currentStep = 0;
const tabs = document.querySelectorAll(".step-tab");

function renderStep(idx) {
  currentStep = (idx + stepsData.length) % stepsData.length;
  const s = stepsData[currentStep];
  document.getElementById("deckNum").textContent = s.num;
  document.getElementById("deckTitle").textContent = s.title;
  document.getElementById("deckDesc").textContent = s.desc;
  document.getElementById("deckTags").innerHTML = s.tags.map((t) => `<li>${t}</li>`).join("");
  document.getElementById("deckPanelLabel").textContent = `Etapa ${currentStep + 1} de 4`;
  document.getElementById("deckPanelStat").textContent = s.stat;
  document.getElementById("deckCounter").textContent = `${currentStep + 1} de 4 · escolha o passo ou arraste o cartão`;
  tabs.forEach((t, i) => t.classList.toggle("active", i === currentStep));
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => renderStep(Number(tab.dataset.step)));
});

let startX = null;
const deck = document.getElementById("stepDeck");
deck.addEventListener("pointerdown", (e) => { startX = e.clientX; });
deck.addEventListener("pointerup", (e) => {
  if (startX === null) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 45) renderStep(currentStep + (dx < 0 ? 1 : -1));
  startX = null;
});

// --- Cards de vídeo (play/pause) ---
const videoCards = document.querySelectorAll(".video-card");

videoCards.forEach((card) => {
  const video = card.querySelector("video");
  const frame = card.querySelector(".video-frame");

  frame.addEventListener("click", () => {
    if (video.paused) {
      videoCards.forEach((other) => {
        if (other !== card) {
          other.querySelector("video").pause();
          other.classList.remove("playing");
        }
      });
      video.play();
      card.classList.add("playing");
    } else {
      video.pause();
      card.classList.remove("playing");
    }
  });
});

// --- Orçamento ao vivo pro WhatsApp ---
let profile = "Residencial";
let goal = "Reduzir a conta de luz";
const slider = document.getElementById("billSlider");
const fmt = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function setProfile(value) {
  profile = value;
  document.querySelectorAll("#profileChips .chip").forEach((b) => {
    b.classList.toggle("active", b.dataset.value === value);
  });
  updateWa();
}

function updateWa() {
  const val = Number(slider.value);
  const est = Math.round(val * 0.8);
  document.getElementById("sliderVal").textContent = val >= 10000 ? "R$ 10.000+" : fmt(val);
  document.getElementById("estSavings").textContent = `Economia estimada: ~${fmt(est)}/mês*`;
  document.getElementById("waPreview").textContent =
    `Olá, Future Energy Plus! Quero uma estimativa solar:\n` +
    `• Perfil: ${profile}\n` +
    `• Objetivo: ${goal}\n` +
    `• Fatura média: ${val >= 10000 ? "acima de R$ 10.000" : fmt(val)}\n` +
    `(Ciente de que os valores são estimativas preliminares.)`;
}

document.querySelectorAll("[data-select-profile]").forEach((card) => {
  card.addEventListener("click", () => setProfile(card.dataset.selectProfile));
});

document.querySelectorAll("#profileChips .chip").forEach((btn) => {
  btn.addEventListener("click", () => setProfile(btn.dataset.value));
});

document.querySelectorAll("#goalChips .chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#goalChips .chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    goal = btn.dataset.value;
    updateWa();
  });
});

slider.addEventListener("input", updateWa);
updateWa();

document.getElementById("sendWa").addEventListener("click", () => {
  if (!document.getElementById("lgpdCheck").checked) {
    alert("Marque a caixa de consentimento para enviar pelo WhatsApp.");
    return;
  }
  const msg = encodeURIComponent(document.getElementById("waPreview").textContent);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank", "noopener");
});

// --- Modais LGPD ---
document.getElementById("openPrivacy").addEventListener("click", () => {
  document.getElementById("privacyModal").showModal();
});
document.getElementById("openTerms").addEventListener("click", () => {
  document.getElementById("termsModal").showModal();
});
document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => btn.closest("dialog").close());
});

// --- Scroll Reveal (fade-in ao entrar, fade-out ao sair) ---
const revealTargets = document.querySelectorAll(
  ".yellow-band .wrap, #aplicacoes .wrap, #caminho .wrap, #obras .wrap, #videos .wrap, #marcas .wrap, #pos-venda .wrap, #orcamento .wrap, .site-footer .wrap"
);

revealTargets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}
// --- Animação suave ao voltar para o topo (clique na logo ou links #topo) ---
document.querySelectorAll('a[href="#topo"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});