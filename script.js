
const DADOS = {
  nome: "Vinicyus",

  papel: ["desenvolvedor", "estudante"],

  status: "disponivel para projetos",

  bio: "Eu me chamo Vinicyus, estudo no Colégio Estadual José Pioli e faço o curso TDS (Técnico em Desenvolvimento de Sistemas). Gosto de fazer projetos em C# e JavaScript.",

  sobre: {
    paragrafo1: "Eu descobri o curso de tecnico em Desenvolvimento de sistemas atravéz de amigos de outras turmas, e professores.",

    paragrafo2: "Criei esse portfólio com objetivo de me apresentar, e mostrar meus projetos.",

    imagem: "eu.png",

    timeline: [
      { data: "2025", texto: "Site da Concessionaria Godoy Motors" },
      { data: "2026", texto: "Site Bom Bar" },
      { data: "2026", texto: "Site Tech For Climate" },
      { data: "2026", texto: "Site NuGames" },
    ],
  },

  curriculoUrl: "curriculo.pdf",

  email: "vinicyusgabriel2109@gmail.com",

  redes: [
    { nome: "Github", url: "https://github.com" },
    { nome: "Linkedin", url: "https://linkedin.com" },
    { nome: "Instagram", url: "https://instagram.com" },
  ],

  projetos: [
    {
      versao: "V1.0",
      titulo: "Bom bar",
      data: "14/12/26",
      descricao: "Site de um bar",
      tags: ["HTML", "CSS", "Javascript"],
      imagem: "bom-bar.png.jpeg",
      LinkDemo: "https://site-bom-bar.vercel.app/",
      LinkRepo: "https://github.com/VinicyusFreitas/Site-Bom-Bar",
    },

    {
      versao: "V2.0",
      titulo: "Concessionaria Godoy Motors",
      data: "15/10/2025",
      descricao: "Site de uma concessionaria de veículos automotivos",
      tags: ["HTML", "CSS", "Javascript"],
      imagem: "godoy-motors.png.jpeg",
      LinkDemo: "https://concessionaria-godoy-motors.vercel.app/",
      LinkRepo: "https://github.com/VinicyusFreitas/concessionaria-Godoy-Motors",
    },

    {
      versao: "V3.0",
      titulo: "Tech for Cilmate",
      data: "15/10/2025",
      descricao: "Site de alertas de calor extremo",
      tags: ["HTML", "CSS", "Javascript"],
      imagem: "tech-for-climate.png.jpeg",
      LinkDemo: "https://tech-for-climate.onrender.com",
      LinkRepo: "https://github.com/VinicyusFreitas/TechForClimate",
    },
  ],

  skills: [
    {
      categoria: "Front-End",
      itens: ["HTML", "CSS", "JavaScript"],
    },

    {
      categoria: "Back-End",
      itens: ["Php", "C#", "Python"],
    },

    {
      categoria: "Dados",
      itens: ["PostgreSQL", "MySQL"],
    },

    {
      categoria: "Ferramentas",
      itens: [
        "Git",
        "GitHub",
        "Visual Studio",
        "Vercel",
        "Docker",
        "DBeaver",
        "VS Code",
      ],
    },
  ],
};


/* =========================
   INICIALIZAÇÃO
========================= */

document.addEventListener("DOMContentLoaded", () => {
  renderConteudo();

  iniciarTema();
  iniciarMenuMobile();
  iniciarTypingEfeito();
  iniciarFiltrosDeProjetos();
  iniciarCopiarEmail();
  iniciarBotaoTopo();
  iniciarLogAnimado();
});


/* =========================
   FUNÇÃO PARA ALTERAR TEXTOS
========================= */

function setText(idOuClasse, texto) {
  const elemento =
    document.getElementById(idOuClasse) ||
    document.querySelector(`.${idOuClasse}`);

  if (elemento) {
    elemento.textContent = texto;
  }
}


/* =========================
   RENDERIZAR CONTEÚDO
========================= */

function renderConteudo() {
  setText("nay-nome", DADOS.nome);
  setText("texto-status", DADOS.status);
  setText("destaque-bio", DADOS.bio);
  setText("rodape-nome", DADOS.nome);
  setText("rodape-ano", new Date().getFullYear());

  document.title = `${DADOS.nome} | Portfólio`;

  setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
  setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);


  /* =========================
     FOTO DA SEÇÃO SOBRE MIM
     Arquivo: eu.png
  ========================= */

  const fotoSobre = document.querySelector(".sobre__foto-moldura");

  if (fotoSobre) {
    fotoSobre.innerHTML = `
      <img
        src="${DADOS.sobre.imagem}"
        alt="Foto de Vinicyus"
        style="
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 12px;
        "
      >
    `;
  }


  /* =========================
     CURRÍCULO
     Arquivo: curriculo.pdf
  ========================= */

  const curriculos = [
    document.getElementById("destaque-curriculo"),
    document.getElementById("contato-curriculo"),
  ];

  curriculos.forEach((cv) => {
    if (cv) {
      cv.href = DADOS.curriculoUrl;
    }
  });


  /* =========================
     LINHA DO TEMPO
  ========================= */

  const tl = document.getElementById("sobre-linha-tempo");

  if (tl) {
    tl.innerHTML = DADOS.sobre.timeline
      .map(
        (item) => `
          <li>
            <span class="linha-data">${item.data}</span>
            <span class="linha-texto">${item.texto}</span>
          </li>
        `
      )
      .join("");
  }


  /* =========================
     REDES SOCIAIS
  ========================= */

  const socialsHtml = DADOS.redes
    .map(
      (r) => `
        <li>
          <a
            href="${r.url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${r.nome}
          </a>
        </li>
      `
    )
    .join("");

  ["destaque-redes", "contato-redes"].forEach((id) => {
    const el = document.getElementById(id);

    if (el) {
      el.innerHTML = socialsHtml;
    }
  });


  /* =========================
     PROJETOS E IMAGENS
  ========================= */

  const timeline = document.getElementById("projetos-linha-tempo");

  if (timeline) {
    timeline.innerHTML = DADOS.projetos
      .filter((p) => p.titulo.trim() !== "")
      .map(
        (p) => `
          <article
            class="projeto"
            data-tags="${p.tags.join(",").toLowerCase()}"
          >

            <div class="projeto__versao">
              ${p.versao}
            </div>

            <div class="projeto__info">

              <h3 class="projeto__titulo">
                ${p.titulo}
              </h3>

              <p class="projeto__meta">
                ${p.data}
              </p>

              <p class="projeto__descricao">
                ${p.descricao}
              </p>

              <div class="projeto__tags">
                ${p.tags
                  .map((t) => `<span class="etiqueta">${t}</span>`)
                  .join("")}
              </div>

              <div class="projeto__links">

                ${
                  p.LinkDemo
                    ? `
                      <a
                        href="${p.LinkDemo}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver demo →
                      </a>
                    `
                    : ""
                }

                ${
                  p.LinkRepo
                    ? `
                      <a
                        href="${p.LinkRepo}"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ver Código →
                      </a>
                    `
                    : ""
                }

              </div>

            </div>

            <div class="projeto__miniatura">

              <img
                src="${p.imagem}"
                alt="Imagem do projeto ${p.titulo}"
                loading="lazy"
              >

            </div>

          </article>
        `
      )
      .join("");
  }


  /* =========================
     FILTROS DE PROJETOS
  ========================= */

  const tags = new Set();

  DADOS.projetos.forEach((p) => {
    if (p.titulo.trim() !== "") {
      p.tags.forEach((t) => tags.add(t));
    }
  });

  const filters = document.getElementById("projetos-filtros");

  if (filters) {
    filters.innerHTML =
      `
        <button
          class="filtro-botao esta-ativo"
          data-filter="todos"
        >
          todos
        </button>
      ` +
      [...tags]
        .map(
          (t) => `
            <button
              class="filtro-botao"
              data-filter="${t.toLowerCase()}"
            >
              ${t}
            </button>
          `
        )
        .join("");
  }


  /* =========================
     HABILIDADES
  ========================= */

  const skillsWrap = document.getElementById("habilidades-grupos");

  if (skillsWrap) {
    skillsWrap.innerHTML = DADOS.skills
      .map(
        (g) => `
          <div class="habilidade-grupo">

            <h3>${g.categoria}</h3>

            <div class="habilidade-grupo__tags">

              ${g.itens
                .map(
                  (i) => `
                    <span class="habilidade-etiqueta">
                      ${i}
                    </span>
                  `
                )
                .join("")}

            </div>

          </div>
        `
      )
      .join("");
  }
}


/* =========================
   ALTERNAR TEMA
========================= */

function iniciarTema() {
  const btn = document.getElementById("alternar-tema");

  if (!btn) return;

  const temaSalvo = localStorage.getItem("portfolio-theme");

  if (temaSalvo === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  btn.addEventListener("click", () => {
    const temaAtual =
      document.documentElement.getAttribute("data-theme");

    if (temaAtual === "light") {
      document.documentElement.removeAttribute("data-theme");

      localStorage.setItem("portfolio-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");

      localStorage.setItem("portfolio-theme", "light");
    }
  });
}


/* =========================
   MENU MOBILE
========================= */

function iniciarMenuMobile() {
  const burger = document.getElementById("menu-hamburguer");
  const links = document.getElementById("menu-links");

  if (!burger || !links) return;

  burger.addEventListener("click", () => {
    const aberto =
      burger.getAttribute("aria-expanded") === "true";

    burger.setAttribute("aria-expanded", String(!aberto));

    links.classList.toggle("esta-aberto");
  });

  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      burger.setAttribute("aria-expanded", "false");

      links.classList.remove("esta-aberto");
    });
  });
}


/* =========================
   EFEITO DE DIGITAÇÃO
========================= */

function iniciarTypingEfeito() {
  const el = document.getElementById("texto-cargo");

  if (!el || !DADOS.papel.length) return;

  const frases = DADOS.papel;

  let fraseIdx = 0;
  let charIdx = 0;
  let apagando = false;

  function tick() {
    const frase = frases[fraseIdx];

    if (!apagando) {
      el.textContent = frase.slice(0, charIdx + 1);

      charIdx++;

      if (charIdx === frase.length) {
        apagando = true;

        setTimeout(tick, 1500);

        return;
      }
    } else {
      el.textContent = frase.slice(0, charIdx - 1);

      charIdx--;

      if (charIdx === 0) {
        apagando = false;

        fraseIdx = (fraseIdx + 1) % frases.length;
      }
    }

    setTimeout(tick, apagando ? 35 : 65);
  }

  tick();
}


/* =========================
   FILTROS DOS PROJETOS
========================= */

function iniciarFiltrosDeProjetos() {
  const chips = document.querySelectorAll(".filtro-botao");

  const projetos = document.querySelectorAll(".projeto");

  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {

      chips.forEach((c) => {
        c.classList.remove("esta-ativo");
      });

      chip.classList.add("esta-ativo");

      const filtro = chip.dataset.filter;

      projetos.forEach((p) => {
        const tags = p.dataset.tags.split(",");

        const mostra =
          filtro === "todos" || tags.includes(filtro);

        p.classList.toggle("esta-oculto", !mostra);
      });

    });
  });
}


/* =========================
   COPIAR E-MAIL
========================= */

function iniciarCopiarEmail() {
  const btn = document.getElementById("copiar-email");

  const label = document.getElementById("copiar-email-texto");

  if (!btn || !label) return;

  btn.addEventListener("click", async () => {
    try {

      if (navigator.clipboard && window.isSecureContext) {

        await navigator.clipboard.writeText(DADOS.email);

        label.textContent = "E-mail copiado!";

      } else {

        const campo = document.createElement("textarea");

        campo.value = DADOS.email;

        campo.setAttribute("readonly", "");

        campo.style.position = "absolute";
        campo.style.left = "-9999px";

        document.body.appendChild(campo);

        campo.select();

        document.execCommand("copy");

        campo.remove();

        label.textContent = "E-mail copiado!";
      }

    } catch (e) {

      label.textContent = DADOS.email;

    }

    setTimeout(() => {
      label.textContent = "Copiar e-mail";
    }, 2200);

  });
}


/* =========================
   BOTÃO VOLTAR AO TOPO
========================= */

function iniciarBotaoTopo() {
  const btn = document.getElementById("voltar-topo");

  if (!btn) return;

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}


/* =========================
   LOG ANIMADO
========================= */

function iniciarLogAnimado() {
  const projetosValidos = DADOS.projetos.filter(
    (p) => p.titulo.trim() !== ""
  );

  const linhas = projetosValidos
    .slice(-3)
    .map(
      (p) =>
        `> deploy ${p.titulo.toLowerCase().replace(/\s+/g, "-")} ${p.versao} ok`
    );

  const ids = [
    "linha-log-1",
    "linha-log-2",
    "linha-log-3",
  ];

  ids.forEach((id, i) => {
    const el = document.getElementById(id);

    if (!el || !linhas[i]) return;

    setTimeout(() => {
      el.textContent = linhas[i];
    }, 900 + i * 450);
  });
}
