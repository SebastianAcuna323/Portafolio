function rellenarPerfil() {
  document.querySelectorAll("[data-perfil]").forEach(function (el) {
    const clave = el.dataset.perfil;
    if (PERFIL[clave] === undefined) return;
    if (clave === "correo") {

      el.textContent = "";
      const enlace = document.createElement("a");
      enlace.href = "mailto:" + PERFIL.correo;
      enlace.textContent = PERFIL.correo;
      el.appendChild(enlace);
    } else {
      el.textContent = PERFIL[clave];
    }
  });
  document.querySelectorAll("[data-perfil-foto]").forEach(function (img) {
    img.src = PERFIL.foto;
  });
  document.querySelectorAll("[data-anio]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

function iniciarMenu() {
  const boton = document.querySelector(".nav__toggle");
  const lista = document.getElementById("menu");
  if (!boton || !lista) return;

  boton.addEventListener("click", function () {
    const abierto = lista.classList.toggle("nav__list--abierto");
    boton.setAttribute("aria-expanded", String(abierto));
  });
}

function pintarRedesFooter() {
  const ul = document.getElementById("footer-redes");
  if (!ul) return;
  REDES.forEach(function (red) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = red.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = red.nombre;
    li.appendChild(a);
    ul.appendChild(li);
  });
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = String(texto);
  return div.innerHTML;
}

rellenarPerfil();
iniciarMenu();
pintarRedesFooter();
