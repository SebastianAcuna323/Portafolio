const POR_PAGINA = 10;
const VERSION_DATOS = "v1";

const estado = {
  todos: [],
  filtrados: [],
  pagina: 1,
  filtros: { nombre: "", categoria: "", desde: "", hasta: "" }
};

const $ = function (id) { return document.getElementById(id); };

function obtenerProyectos() {
  return new Promise(function (resolver, rechazar) {
    setTimeout(function () {
      try {
        const guardado = JSON.parse(localStorage.getItem("proyectos") || "null");
        if (guardado && guardado.version === VERSION_DATOS) {
          resolver(guardado.datos);
          return;
        }
        localStorage.setItem("proyectos", JSON.stringify({ version: VERSION_DATOS, datos: PROYECTOS }));
        resolver(PROYECTOS);
      } catch (e) {
        rechazar(e);
      }
    }, 600);
  });
}

function formatoMoneda(valor) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(valor);
}

function formatoFecha(iso) {
  const partes = iso.split("-");
  const fecha = new Date(Number(partes[0]), Number(partes[1]) - 1, Number(partes[2]));
  return fecha.toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" });
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

const COLORES = ["#e8505b", "#3b82c4", "#1f8a5b", "#8e5bd1", "#d98a1c", "#2b9aa0"];
function colorDeCategoria(categoria) {
  const categorias = Array.from(new Set(estado.todos.map(function (p) { return p.categoria; }))).sort();
  return COLORES[categorias.indexOf(categoria) % COLORES.length];
}

function llenarSelectorCategorias() {
  const select = $("f-categoria");
  const categorias = Array.from(new Set(estado.todos.map(function (p) { return p.categoria; }))).sort();
  categorias.forEach(function (c) {
    const op = document.createElement("option");
    op.value = c;
    op.textContent = c;
    select.appendChild(op);
  });
}

function aplicarFiltros() {
  const texto = normalizar(estado.filtros.nombre);
  const categoria = estado.filtros.categoria;
  const desde = estado.filtros.desde;
  const hasta = estado.filtros.hasta;

  estado.filtrados = estado.todos.filter(function (p) {
    const cumpleNombre = texto === "" || normalizar(p.nombre).includes(texto);
    const cumpleCategoria = categoria === "" || p.categoria === categoria;
    const cumpleDesde = desde === "" || p.fecha >= desde;
    const cumpleHasta = hasta === "" || p.fecha <= hasta;
    return cumpleNombre && cumpleCategoria && cumpleDesde && cumpleHasta;
  });
  estado.pagina = 1;
  pintar();
}

function leerFiltrosDelFormulario() {
  estado.filtros.nombre = $("f-nombre").value;
  estado.filtros.categoria = $("f-categoria").value;
  estado.filtros.desde = $("f-desde").value;
  estado.filtros.hasta = $("f-hasta").value;
}

function fechasValidas() {
  const aviso = $("err-fechas");
  const desde = $("f-desde").value;
  const hasta = $("f-hasta").value;
  if (desde && hasta && desde > hasta) {
    aviso.textContent = "La fecha «desde» no puede ser posterior a la fecha «hasta».";
    return false;
  }
  aviso.textContent = "";
  return true;
}

function limpiarFiltros() {
  $("f-nombre").value = "";
  $("f-categoria").value = "";
  $("f-desde").value = "";
  $("f-hasta").value = "";
  $("err-fechas").textContent = "";
  estado.filtros = { nombre: "", categoria: "", desde: "", hasta: "" };
  aplicarFiltros();
}

function pintar() {
  pintarTarjetas();
  pintarPaginacion();
}

function pintarTarjetas() {
  const contenedor = $("cards");
  const total = estado.filtrados.length;
  const inicio = (estado.pagina - 1) * POR_PAGINA;
  const visibles = estado.filtrados.slice(inicio, inicio + POR_PAGINA);

  contenedor.innerHTML = "";
  $("vacio").hidden = total !== 0;

  visibles.forEach(function (p) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML =
      '<span class="card__tag">' + escaparHTML(p.categoria) + "</span>" +
      "<h3>" + escaparHTML(p.nombre) + "</h3>" +
      "<dl>" +
        "<dt>Cliente</dt><dd>" + escaparHTML(p.cliente) + "</dd>" +
        "<dt>Fecha</dt><dd>" + escaparHTML(formatoFecha(p.fecha)) + "</dd>" +
        "<dt>Tecnología</dt><dd>" + escaparHTML(p.tecnologia) + "</dd>" +
      "</dl>" +
      '<button class="btn btn--small" type="button" data-id="' + p.id + '">Ver detalle</button>';
    contenedor.appendChild(card);
  });

  if (total === 0) {
    $("resumen").textContent = "0 proyectos";
    $("pagina-info").textContent = "";
  } else {
    $("resumen").textContent = "Mostrando " + (inicio + 1) + "–" + (inicio + visibles.length) + " de " + total + " proyectos";
    $("pagina-info").textContent = "Página " + estado.pagina + " de " + Math.ceil(total / POR_PAGINA);
  }
}

function pintarPaginacion() {
  const nav = $("paginacion");
  const totalPaginas = Math.ceil(estado.filtrados.length / POR_PAGINA);
  nav.innerHTML = "";
  if (totalPaginas <= 1) return;

  function crearBoton(texto, pagina, opciones) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pagina-btn";
    b.textContent = texto;
    if (opciones && opciones.etiqueta) b.setAttribute("aria-label", opciones.etiqueta);
    if (opciones && opciones.deshabilitado) b.disabled = true;
    if (opciones && opciones.actual) b.setAttribute("aria-current", "page");
    b.addEventListener("click", function () { irAPagina(pagina); });
    nav.appendChild(b);
  }

  crearBoton("‹ Anterior", estado.pagina - 1, { deshabilitado: estado.pagina === 1, etiqueta: "Página anterior" });
  for (let i = 1; i <= totalPaginas; i++) {
    crearBoton(String(i), i, { actual: i === estado.pagina, etiqueta: "Ir a la página " + i });
  }
  crearBoton("Siguiente ›", estado.pagina + 1, { deshabilitado: estado.pagina === totalPaginas, etiqueta: "Página siguiente" });
}

function irAPagina(numero) {
  estado.pagina = numero;
  pintar();
  document.querySelector(".resumen").scrollIntoView({ behavior: "smooth", block: "start" });
}

let botonQueAbrio = null;

function abrirDetalle(id) {
  const p = estado.todos.find(function (x) { return x.id === id; });
  if (!p) return;

  function fila(etiqueta, valor, extra) {
    return '<div class="detalle__fila' + (extra ? " detalle__fila--extra" : "") + '"><dt>' + etiqueta + "</dt><dd>" + escaparHTML(valor) + "</dd></div>";
  }

  $("sidebar-cuerpo").innerHTML =
    '<div class="sidebar__banda" style="background:' + colorDeCategoria(p.categoria) + '" aria-hidden="true">' + escaparHTML(p.nombre.charAt(0)) + "</div>" +
    '<dl class="detalle">' +
      fila("Nombre", p.nombre) +
      fila("Categoría", p.categoria) +
      fila("Cliente", p.cliente) +
      fila("Fecha de finalización", formatoFecha(p.fecha)) +
      fila("Tecnología", p.tecnologia) +
      fila("Presupuesto", formatoMoneda(p.presupuesto), true) +
      fila("Integrantes", p.integrantes + (p.integrantes === 1 ? " persona" : " personas"), true) +
      fila("Descripción", p.descripcion, true) +
    "</dl>";

  $("sidebar-titulo").textContent = p.nombre;
  $("sidebar").classList.add("sidebar--abierto");
  $("sidebar").setAttribute("aria-hidden", "false");
  $("overlay").classList.add("overlay--visible");
  $("sidebar-cerrar").focus();
}

function cerrarDetalle() {
  $("sidebar").classList.remove("sidebar--abierto");
  $("sidebar").setAttribute("aria-hidden", "true");
  $("overlay").classList.remove("overlay--visible");
  if (botonQueAbrio) botonQueAbrio.focus();
}

function iniciar() {

  $("cards").addEventListener("click", function (e) {
    const boton = e.target.closest("button[data-id]");
    if (!boton) return;
    botonQueAbrio = boton;
    abrirDetalle(Number(boton.dataset.id));
  });

  $("sidebar-cerrar").addEventListener("click", cerrarDetalle);
  $("overlay").addEventListener("click", cerrarDetalle);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && $("sidebar").classList.contains("sidebar--abierto")) cerrarDetalle();
  });

  $("form-filtros").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!fechasValidas()) return;
    leerFiltrosDelFormulario();
    aplicarFiltros();
  });
  $("btn-limpiar").addEventListener("click", limpiarFiltros);

  obtenerProyectos()
    .then(function (datos) {
      estado.todos = datos;
      llenarSelectorCategorias();

      $("cargando").hidden = true;
      aplicarFiltros();
    })
    .catch(function () {
      $("cargando").textContent = "No se pudieron cargar los proyectos. Recarga la página.";
    });
}

iniciar();
