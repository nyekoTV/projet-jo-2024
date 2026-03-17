const ecosystemData = {
  gouvernance: [
    {
      name: "CIO",
      role: "Institution internationale",
      summary: "Supervise la stratégie olympique et la gouvernance globale.",
      details: [
        "Définit les grandes orientations du mouvement olympique",
        "Valide les règles et l'organisation générale",
        "Coordonne avec les comités nationaux"
      ]
    },
    {
      name: "Comité d'organisation",
      role: "Pilotage opérationnel",
      summary: "Orchestre la mise en œuvre locale des Jeux.",
      details: [
        "Planifie les sites et les calendriers",
        "Coordonne la logistique, l'accueil et les services",
        "Travaille avec les collectivités et partenaires"
      ]
    }
  ],
  sport: [
    {
      name: "Athlètes",
      role: "Acteurs centraux",
      summary: "Au cœur de la performance, de la visibilité et de l'émotion sportive.",
      details: [
        "Participent aux compétitions",
        "Portent les valeurs de dépassement et d'exemplarité",
        "Créent le lien entre sport et public"
      ]
    },
    {
      name: "Fédérations",
      role: "Encadrement sportif",
      summary: "Garantissent les règles, les épreuves et l'encadrement des disciplines.",
      details: [
        "Gèrent les disciplines sportives",
        "Encadrent l'application des règlements",
        "Contribuent à la préparation des compétitions"
      ]
    }
  ],
  public: [
    {
      name: "Sponsors",
      role: "Soutien financier",
      summary: "Apportent financement, visibilité et dispositifs de communication.",
      details: [
        "Financent une partie des dispositifs",
        "Déploient des campagnes de communication",
        "Associent leur image à l'événement"
      ]
    },
    {
      name: "Spectateurs",
      role: "Audience & engagement",
      summary: "Participent à l'expérience, à l'ambiance et au rayonnement des JO.",
      details: [
        "Consomment l'expérience sur site ou à distance",
        "Renforcent l'impact médiatique de l'événement",
        "Créent une dynamique populaire autour des Jeux"
      ]
    }
  ]
};

const performanceData = [
  { athlete: "Léa Martin", event: "100m", competition: "Championnats", period: "2023", score: 82, detail: "Temps amélioré de 5% sur la saison." },
  { athlete: "Yanis Diallo", event: "100m", competition: "Jeux", period: "2024", score: 91, detail: "Finale atteinte avec un record personnel." },
  { athlete: "Mila Bernard", event: "Natation", competition: "Jeux", period: "2024", score: 88, detail: "Excellente régularité sur 200m." },
  { athlete: "Nolan Petit", event: "Natation", competition: "Championnats", period: "2023", score: 74, detail: "Progression technique constante." },
  { athlete: "Inès Robert", event: "Cyclisme", competition: "Coupe du monde", period: "2024", score: 86, detail: "Très bon ratio endurance / sprint." },
  { athlete: "Sacha Morel", event: "Cyclisme", competition: "Jeux", period: "2024", score: 93, detail: "Pic de performance sur la période olympique." }
];

const innovationData = [
  { title: "Vidéoprotection intelligente", category: "sécurité", impact: 88, sustainability: 60, usability: 72, performance: 84, description: "Détection rapide d'incidents et supervision renforcée." },
  { title: "Plateformes de diffusion multi-écrans", category: "diffusion", impact: 82, sustainability: 54, usability: 90, performance: 86, description: "Expérience enrichie pour les audiences sur plusieurs supports." },
  { title: "Bâtiments sobres et modulaires", category: "infrastructures", impact: 91, sustainability: 92, usability: 74, performance: 78, description: "Conception durable et réutilisation des infrastructures." },
  { title: "Mobilité connectée en temps réel", category: "transport", impact: 79, sustainability: 83, usability: 88, performance: 76, description: "Flux voyageurs optimisés et meilleure orientation." },
  { title: "Analyse de données sportives", category: "data", impact: 85, sustainability: 58, usability: 80, performance: 89, description: "Suivi des performances et aide à la décision en direct." }
];

function renderEcosystem(theme = "gouvernance") {
  const grid = document.getElementById("ecosystemGrid");
  grid.innerHTML = "";

  ecosystemData[theme].forEach((item, index) => {
    const card = document.createElement("button");
    card.className = "card-actor";
    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.summary}</p>
      <span class="actor-meta">${item.role}</span>
    `;
    card.addEventListener("click", () => showActorDetail(item));
    card.addEventListener("mouseenter", () => showActorDetail(item));
    grid.appendChild(card);

    if (index === 0) {
      showActorDetail(item);
    }
  });
}

function showActorDetail(item) {
  document.getElementById("detailTitle").textContent = item.name;
  document.getElementById("detailText").textContent = item.summary;
  const list = document.getElementById("detailList");
  list.innerHTML = "";
  item.details.forEach(detail => {
    const li = document.createElement("li");
    li.textContent = detail;
    list.appendChild(li);
  });
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderEcosystem(btn.dataset.theme);
    });
  });
}

function populateFilters() {
  const events = [...new Set(performanceData.map(item => item.event))];
  const competitions = [...new Set(performanceData.map(item => item.competition))];
  const periods = [...new Set(performanceData.map(item => item.period))];

  fillSelect("eventFilter", events);
  fillSelect("competitionFilter", competitions);
  fillSelect("periodFilter", periods);
}

function fillSelect(id, values) {
  const select = document.getElementById(id);
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function getFilteredPerformanceData() {
  const eventValue = document.getElementById("eventFilter").value;
  const competitionValue = document.getElementById("competitionFilter").value;
  const periodValue = document.getElementById("periodFilter").value;

  return performanceData.filter(item => {
    const eventOk = eventValue === "all" || item.event === eventValue;
    const competitionOk = competitionValue === "all" || item.competition === competitionValue;
    const periodOk = periodValue === "all" || item.period === periodValue;
    return eventOk && competitionOk && periodOk;
  });
}

function renderBarChart() {
  const chart = document.getElementById("barChart");
  chart.innerHTML = "";
  const data = getFilteredPerformanceData();

  if (data.length === 0) {
    chart.innerHTML = "<p>Aucune donnée pour ce filtre.</p>";
    document.getElementById("athleteDetail").textContent = "Aucune performance disponible.";
    return;
  }

  data.forEach(item => {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <strong>${item.athlete}</strong>
      <div class="bar-track">
        <div class="bar-fill" data-score="${item.score}" title="Cliquer pour le détail"></div>
      </div>
      <span>${item.score}</span>
    `;

    chart.appendChild(row);

    const fill = row.querySelector(".bar-fill");
    requestAnimationFrame(() => {
      fill.style.width = `${item.score}%`;
    });

    fill.addEventListener("click", () => {
      document.getElementById("athleteDetail").innerHTML = `
        <strong>${item.athlete}</strong><br>
        Épreuve : ${item.event}<br>
        Compétition : ${item.competition}<br>
        Période : ${item.period}<br>
        Score : ${item.score}/100<br><br>
        ${item.detail}
      `;
    });
  });

  document.getElementById("athleteDetail").textContent = "Clique sur une barre pour voir le détail.";
}

function setupFilters() {
  ["eventFilter", "competitionFilter", "periodFilter"].forEach(id => {
    document.getElementById(id).addEventListener("change", renderBarChart);
  });
}

function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.25 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

function renderInnovations(category = "all") {
  const grid = document.getElementById("innovationGrid");
  grid.innerHTML = "";

  const filtered = innovationData.filter(item => category === "all" || item.category === category);

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "innovation-card";
    card.innerHTML = `
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      <span class="innovation-meta">${item.category}</span>
    `;
    grid.appendChild(card);
  });

  renderGauges(filtered);
  renderRadar(filtered);
}

function renderGauges(items) {
  const gauges = document.getElementById("gauges");
  gauges.innerHTML = "";

  if (!items.length) return;

  const averages = {
    impact: average(items.map(i => i.impact)),
    sustainability: average(items.map(i => i.sustainability)),
    usability: average(items.map(i => i.usability)),
    performance: average(items.map(i => i.performance))
  };

  const labels = {
    impact: "Impact global",
    sustainability: "Durabilité",
    usability: "Utilisabilité",
    performance: "Performance"
  };

  Object.entries(averages).forEach(([key, value]) => {
    const div = document.createElement("div");
    div.className = "gauge-item";
    div.innerHTML = `
      <h4>${labels[key]}</h4>
      <div class="gauge-track">
        <div class="gauge-fill" style="width:${value}%"></div>
      </div>
      <small>${value}/100</small>
    `;
    gauges.appendChild(div);
  });
}

function renderRadar(items) {
  const canvas = document.getElementById("radarCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!items.length) return;

  const metrics = [
    average(items.map(i => i.impact)),
    average(items.map(i => i.sustainability)),
    average(items.map(i => i.usability)),
    average(items.map(i => i.performance))
  ];

  const labels = ["Impact", "Durabilité", "Usage", "Perf"];
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const radius = 105;
  const levels = 4;

  ctx.strokeStyle = "#cfd8e3";
  ctx.fillStyle = "#143d7a";
  ctx.font = "12px Arial";

  for (let level = 1; level <= levels; level++) {
    const r = radius * (level / levels);
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (-Math.PI / 2) + (i * (Math.PI * 2 / 4));
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }

  for (let i = 0; i < 4; i++) {
    const angle = (-Math.PI / 2) + (i * (Math.PI * 2 / 4));
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(x, y);
    ctx.stroke();

    const labelX = cx + Math.cos(angle) * (radius + 24);
    const labelY = cy + Math.sin(angle) * (radius + 24);
    ctx.fillText(labels[i], labelX - 22, labelY);
  }

  ctx.beginPath();
  metrics.forEach((value, i) => {
    const angle = (-Math.PI / 2) + (i * (Math.PI * 2 / 4));
    const r = radius * (value / 100);
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(214, 40, 57, 0.25)";
  ctx.strokeStyle = "#d62839";
  ctx.lineWidth = 2;
  ctx.fill();
  ctx.stroke();
}

function average(values) {
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
}

function setupInnovationFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderInnovations(btn.dataset.category);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderEcosystem();
  setupTabs();

  populateFilters();
  setupFilters();
  renderBarChart();

  setupScrollReveal();

  renderInnovations();
  setupInnovationFilters();
});
