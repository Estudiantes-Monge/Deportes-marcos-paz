const DATOS_DEPORTES = [
  { taller: "Futsal", categoria: "Deporte", sede: "Playón La Trocha 2", barrio: "La Trocha", direccion: "Predio La Trocha - Barrio La Trocha", horario: "Martes y Jueves de 17:30 a 19:00 hs", cupo: 24, inscriptos: 24, lista_espera: 14 },
  { taller: "Taekwondo", categoria: "Deporte", sede: "UMI El Torchiaro", barrio: "El Torchiaro", direccion: "Sede UMI El Torchiaro - Barrio El Torchiaro", horario: "Lunes y Miércoles de 18:00 a 19:30 hs", cupo: 25, inscriptos: 25, lista_espera: 15 },
  { taller: "Básquet", categoria: "Deporte", sede: "Playón Deportivo CIC", barrio: "Perón y Eva Duarte", direccion: "Predio CIC - Barrio Perón y Eva Duarte", horario: "Martes y Jueves de 17:00 a 18:30 hs", cupo: 25, inscriptos: 21, lista_espera: 0 },
  { taller: "Hockey", categoria: "Deporte", sede: "Playón Obrero", barrio: "La Capilla", direccion: "Playón Obrero - Barrio La Capilla", horario: "Miércoles y Viernes de 17:30 a 19:00 hs", cupo: 24, inscriptos: 24, lista_espera: 13 },
  { taller: "Handball", categoria: "Deporte", sede: "UMI Talitas-Tonel", barrio: "Las Talitas", direccion: "Sede UMI Talitas-Tonel - Barrio Las Talitas", horario: "Lunes y Miércoles de 17:00 a 18:30 hs", cupo: 24, inscriptos: 20, lista_espera: 0 },
  { taller: "Fútbol Inclusivo", categoria: "Deporte", sede: "UMI Talitas-Tonel", barrio: "Las Talitas", direccion: "Sede UMI Talitas-Tonel - Barrio Las Talitas", horario: "Sábados de 10:00 a 12:00 hs", cupo: 20, inscriptos: 17, lista_espera: 0 },
  { taller: "Ludoteca Deportiva", categoria: "Deporte", sede: "UMI Santa María", barrio: "Santa María", direccion: "Sede UMI Santa María - Barrio Santa María", horario: "Martes y Jueves de 16:30 a 18:00 hs", cupo: 25, inscriptos: 22, lista_espera: 0 },
  { taller: "Atletismo", categoria: "Deporte", sede: "Pista Atletismo", barrio: "Centro", direccion: "Pista Municipal - Zona Centro", horario: "Lunes, Miércoles y Viernes de 17:00 a 18:30 hs", cupo: 30, inscriptos: 26, lista_espera: 0 },
  { taller: "Escalada y Montañismo", categoria: "Deporte", sede: "Paseo de la Estación", barrio: "Centro", direccion: "Paseo de la Estación - Zona Centro", horario: "Sábados de 14:30 a 16:30 hs", cupo: 20, inscriptos: 20, lista_espera: 12 },
  { taller: "Tenis", categoria: "Deporte", sede: "Club SAPA", barrio: "Centro", direccion: "Club SAPA - Zona Centro", horario: "Martes y Jueves de 17:00 a 18:30 hs", cupo: 20, inscriptos: 16, lista_espera: 0 }
];

let deportes = [];
let nombreUsuario = "";
let deporteSeleccionado = null;

// 1. Control de pantalla de bienvenida (5 segundos)
function iniciarBienvenida() {
  const pasarASolicitarNombre = () => {
    document.getElementById("pantalla-bienvenida").classList.add("oculto");
    document.getElementById("pantalla-nombre").classList.remove("oculto");
    document.getElementById("input-nombre-usuario").focus();
  };

  const temporizador = setTimeout(pasarASolicitarNombre, 5000);

  document.getElementById("btn-saltar-intro").addEventListener("click", () => {
    clearTimeout(temporizador);
    pasarASolicitarNombre();
  });
}

// 2. Guardar nombre del usuario y abrir el portal
function configurarIngresoNombre() {
  document.getElementById("form-nombre").addEventListener("submit", (e) => {
    e.preventDefault();
    const valor = document.getElementById("input-nombre-usuario").value.trim();
    if (!valor) return;

    nombreUsuario = valor;
    document.getElementById("pantalla-nombre").classList.add("oculto");
    document.getElementById("portal-principal").classList.remove("oculto");

    document.getElementById("saludo-usuario").textContent = `Hola, ${nombreUsuario}`;
    document.getElementById("titulo-buscador").textContent = `${nombreUsuario}, ¿qué deporte deseás consultar?`;
  });
}

// 3. Renderizar botones grandes de deportes
function renderizarBotonesDeportes(filtro = "") {
  const contenedor = document.getElementById("botones-deportes");
  contenedor.innerHTML = "";

  const texto = filtro.trim().toLowerCase();
  const filtrados = deportes.filter((d) =>
    `${d.taller} ${d.barrio} ${d.sede}`.toLowerCase().includes(texto)
  );

  filtrados.forEach((deporte) => {
    const vacantes = Math.max(0, deporte.cupo - deporte.inscriptos);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-deporte";
    if (deporteSeleccionado && deporteSeleccionado.taller === deporte.taller) {
      btn.classList.add("seleccionado");
    }

    btn.innerHTML = `
      <span class="btn-deporte-titulo">${deporte.taller}</span>
      <span class="btn-deporte-sub">Barrio ${deporte.barrio} • ${vacantes > 0 ? `${vacantes} cupos disponibles` : "Lista de espera"}</span>
    `;

    btn.addEventListener("click", () => seleccionarDeporte(deporte));
    contenedor.appendChild(btn);
  });
}

// 4. Buscador con sugerencias desplegables
function configurarBuscador() {
  const input = document.getElementById("buscador");
  const listaSugerencias = document.getElementById("sugerencias");

  const mostrarSugerencias = () => {
    const texto = input.value.trim().toLowerCase();
    const coincidencias = deportes.filter((d) =>
      `${d.taller} ${d.barrio} ${d.sede}`.toLowerCase().includes(texto)
    );

    listaSugerencias.innerHTML = "";

    if (coincidencias.length === 0) {
      listaSugerencias.innerHTML = `<div class="sugerencia-item">No se encontraron deportes con ese nombre.</div>`;
    } else {
      coincidencias.forEach((d) => {
        const vacantes = Math.max(0, d.cupo - d.inscriptos);
        const item = document.createElement("div");
        item.className = "sugerencia-item";
        item.innerHTML = `
          <strong>${d.taller}</strong>
          <span>${d.sede} (${d.barrio}) — ${vacantes > 0 ? "Con cupo" : "Lista de espera"}</span>
        `;
        item.addEventListener("click", () => {
          input.value = d.taller;
          listaSugerencias.classList.add("oculto");
          seleccionarDeporte(d);
        });
        listaSugerencias.appendChild(item);
      });
    }

    listaSugerencias.classList.remove("oculto");
  };

  input.addEventListener("focus", mostrarSugerencias);
  input.addEventListener("input", () => {
    mostrarSugerencias();
    renderizarBotonesDeportes(input.value);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".buscador-wrapper")) {
      listaSugerencias.classList.add("oculto");
    }
  });
}

// 5. Mostrar detalle del deporte seleccionado + formulario de preinscripción
function seleccionarDeporte(deporte) {
  deporteSeleccionado = deporte;
  renderizarBotonesDeportes(document.getElementById("buscador").value);

  const vacantes = Math.max(0, deporte.cupo - deporte.inscriptos);
  const hayCupo = vacantes > 0;
  const panel = document.getElementById("detalle-deporte");
  panel.classList.remove("oculto");

  const opcionesSedes = [...new Set(deportes.map((d) => `${d.sede} (${d.barrio})`))];
  const opcionesDeportes = deportes.map((d) => d.taller);

  panel.innerHTML = `
    <div class="detalle-header">
      <h3>${deporte.taller}</h3>
      <span class="estado-cupo ${hayCupo ? "estado-disponible" : "estado-lleno"}">
        ${hayCupo ? `Cupos disponibles: ${vacantes} lugares` : "Cupo completo — Inscripción a lista de espera"}
      </span>
    </div>

    <div class="info-grid">
      <div class="info-caja">
        <span>Barrio</span>
        <strong>${deporte.barrio}</strong>
      </div>
      <div class="info-caja">
        <span>UMI / Sede y Dirección</span>
        <strong>${deporte.sede} — ${deporte.direccion}</strong>
      </div>
      <div class="info-caja">
        <span>Horario del deporte</span>
        <strong>${deporte.horario}</strong>
      </div>
    </div>

    <div class="formulario-box">
      <h4>${hayCupo ? `Preinscripción a ${deporte.taller}` : `Registro en Lista de Espera — ${deporte.taller}`}</h4>
      <p>
        ${nombreUsuario}, completá los datos del participante para ${
          hayCupo
            ? "reservar tu vacante."
            : "anotarte en la lista de espera y avisarte por celular en cuanto se libere un lugar."
        }
      </p>

      <form id="form-preinscripcion">
        <div class="form-grid">
          <div class="campo">
            <label for="inscripto-nombre">Nombre</label>
            <input type="text" id="inscripto-nombre" value="${nombreUsuario}" required />
          </div>
          <div class="campo">
            <label for="inscripto-apellido">Apellido</label>
            <input type="text" id="inscripto-apellido" placeholder="Ingresá el apellido" required />
          </div>
          <div class="campo">
            <label for="inscripto-dni">DNI</label>
            <input type="text" id="inscripto-dni" placeholder="Sin puntos (ej: 45123456)" required />
          </div>
          <div class="campo">
            <label for="inscripto-edad">Edad</label>
            <input type="number" id="inscripto-edad" min="4" max="99" placeholder="Edad en años" required />
          </div>
          <div class="campo">
            <label for="select-umi">UMI / Sede</label>
            <select id="select-umi" required>
              ${opcionesSedes
                .map(
                  (sede) =>
                    `<option value="${sede}" ${
                      sede.includes(deporte.sede) ? "selected" : ""
                    }>${sede}</option>`
                )
                .join("")}
            </select>
          </div>
          <div class="campo">
            <label for="select-deporte">Deporte</label>
            <select id="select-deporte" required>
              ${opcionesDeportes
                .map(
                  (dep) =>
                    `<option value="${dep}" ${dep === deporte.taller ? "selected" : ""}>${dep}</option>`
                )
                .join("")}
            </select>
          </div>
          ${
            !hayCupo
              ? `
          <div class="campo">
            <label for="inscripto-celular">Número de celular (para avisarte cuando haya lugar)</label>
            <input type="tel" id="inscripto-celular" placeholder="Ej: 11 1234-5678" required />
          </div>`
              : ""
          }
        </div>

        <button type="submit" class="btn-principal-grande">
          ${hayCupo ? "Confirmar Reserva de Lugar" : "Anotarme en Lista de Espera"}
        </button>
      </form>

      <div id="resultado-preinscripcion" class="oculto"></div>
    </div>
  `;

  panel.scrollIntoView({ behavior: "smooth", block: "start" });

  document.getElementById("form-preinscripcion").addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = document.getElementById("inscripto-nombre").value.trim();
    const ape = document.getElementById("inscripto-apellido").value.trim();
    const dni = document.getElementById("inscripto-dni").value.trim();
    const edad = document.getElementById("inscripto-edad").value.trim();
    const umiElegida = document.getElementById("select-umi").value;
    const deporteElegido = document.getElementById("select-deporte").value;
    const cajaResultado = document.getElementById("resultado-preinscripcion");

    cajaResultado.classList.remove("oculto");

    if (hayCupo) {
      cajaResultado.className = "mensaje-confirmacion confirmacion-ok";
      cajaResultado.innerHTML = `
        <strong>¡Felicitaciones, ${nombreUsuario}! Tu lugar quedó reservado.</strong><br />
        Registramos la preinscripción de <strong>${nom} ${ape}</strong> (DNI: ${dni}, ${edad} años) para
        <strong>${deporteElegido}</strong> en <strong>${umiElegida}</strong>.<br />
        Por favor, acercate a la UMI de <strong>lunes a viernes en el horario de 8:00 hs a 17:00 hs</strong> para terminar la inscripción.
      `;
    } else {
      const celular = document.getElementById("inscripto-celular").value.trim();
      cajaResultado.className = "mensaje-confirmacion confirmacion-espera";
      cajaResultado.innerHTML = `
        <strong>${nombreUsuario}, quedaste registrado/a en la lista de espera.</strong><br />
        Anotamos a <strong>${nom} ${ape}</strong> (DNI: ${dni}, ${edad} años) en la lista de espera de
        <strong>${deporteElegido}</strong> en <strong>${umiElegida}</strong>.<br />
        Nos comunicaremos a tu celular <strong>${celular}</strong> apenas se libere un lugar.
      `;
    }
  });
}

// 6. Inicialización general
async function iniciar() {
  try {
    const respuesta = await fetch("resultados.json");
    if (!respuesta.ok) throw new Error("Sin JSON");
    deportes = await respuesta.json();
  } catch {
    deportes = DATOS_DEPORTES;
  }

  iniciarBienvenida();
  configurarIngresoNombre();
  configurarBuscador();
  renderizarBotonesDeportes();
}

iniciar();