const paineis = [
  {
    titulo: "Fluxo de caixa",
    descricao:
      "Visão das entradas e saídas financeiras, com saldo ao longo do tempo, margem de lucro e margem por centro de custo, para apoiar decisões financeiras.",
    ferramentas: ["Power BI", "DAX", "Excel / CSV"],
    imagem: "./assets/painel-fluxo-caixa.png",
    link: "https://github.com/Helenapl145/fluxoDeCaixa-PowerBi",
  },
  {
    titulo: "Horas de jogo e performance",
    descricao:
      "Relaciona o tempo de jogo com foco, estresse e produtividade, a partir do dataset público Gaming Hours vs Academic and Work Performance, do Kaggle.",
    ferramentas: ["Power BI", "Figma", "Kaggle"],
    imagem: "./assets/painel-gaming.png",
    link: "https://github.com/Helenapl145/gamingVSPerformance---Power-BI",
  },
];

const lista = document.getElementById("paineisLista");
const esc = (t) =>
  String(t ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

if (paineis.length === 0) {
  lista.innerHTML = ["Em breve", "Em breve"]
    .map(
      () =>
        '<article class="card vazio"><div><strong>Painel em preparação</strong>Novos dashboards serão publicados aqui.</div></article>',
    )
    .join("");
} else {
  lista.innerHTML = paineis
    .map((p) => {
      const media = p.embed
        ? `<iframe src="${esc(p.embed)}" title="${esc(p.titulo)}" loading="lazy" allowfullscreen></iframe>`
        : p.imagem
          ? `<img class="painel-img" src="${esc(p.imagem)}" alt="Captura do painel ${esc(p.titulo)}" loading="lazy">`
          : "";
      const tools = (p.ferramentas || [])
        .map((f) => `<li>${esc(f)}</li>`)
        .join("");
      const link = p.link
        ? `<p class="links"><a href="${esc(p.link)}" target="_blank" rel="noopener">Ver no GitHub</a></p>`
        : "";
      return `<article class="card">${media}<div class="card-body"><h3>${esc(p.titulo)}</h3><p>${esc(p.descricao)}</p><ul class="chips">${tools}</ul>${link}</div></article>`;
    })
    .join("");
}

/* Menu no celular */
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", String(open));
}

btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
