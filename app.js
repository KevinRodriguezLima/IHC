let partidoActual = null;
let temaActual = "Todos";

const partidosDiv = document.getElementById("partidos");
const propuestasDiv = document.getElementById("propuestas");
const explicacionP = document.getElementById("explicacion");
const problemaSpan = document.getElementById("problema");
const resumenDiv = document.getElementById("resumen");

/* ================================
   SCROLL CON BOTONES (PARTIDOS)
================================ */

const btnUp = document.getElementById("scroll-up");
const btnDown = document.getElementById("scroll-down");

const SCROLL_PX = 140;

btnUp.addEventListener("click", () => {
  partidosDiv.scrollTop -= SCROLL_PX;
});

btnDown.addEventListener("click", () => {
  partidosDiv.scrollTop += SCROLL_PX;
});

/* ================================
   MOSTRAR PARTIDOS
================================ */

partidos.forEach(partido => {
  const btn = document.createElement("button");
  btn.className = "partido-btn";

  const img = document.createElement("img");
  img.src = partido.logo;
  img.alt = `Logo de ${partido.nombre}`;
  img.className = "partido-logo";

  const span = document.createElement("span");
  span.textContent = partido.nombre;

  btn.appendChild(img);
  btn.appendChild(span);

  btn.addEventListener("click", () => {
    seleccionarPartido(partido);
  });

  partidosDiv.appendChild(btn);
});


function seleccionarPartido(partido) {
  partidoActual = partido;
  renderPropuestas();
}

function renderPropuestas() {
  propuestasDiv.innerHTML = "";
  if (!partidoActual) return;

  partidoActual.propuestas
    .filter(p => temaActual === "Todos" || p.tema === temaActual)
    .forEach(p => {
      const div = document.createElement("div");
      div.className = "propuesta";
      div.innerHTML = `
        <strong>${p.titulo}</strong>
        <span class="badge ${p.tipo}">${p.tipo}</span>
        <p>${p.tema}</p>
      `;
      div.onclick = () => mostrarDetalle(p);
      propuestasDiv.appendChild(div);
    });
}

function mostrarDetalle(p) {
  explicacionP.textContent = p.explicacion;
  problemaSpan.textContent = p.problema;
  resumenDiv.textContent = `Has revisado: ${p.titulo}`;
}

// Filtros
document.querySelectorAll("#filtros button").forEach(btn => {
  btn.onclick = () => {
    // quitar activo a todos
    document.querySelectorAll("#filtros button")
      .forEach(b => b.classList.remove("activo"));

    // marcar activo el clickeado
    btn.classList.add("activo");

    temaActual = btn.dataset.tema;
    renderPropuestas();
  };
});