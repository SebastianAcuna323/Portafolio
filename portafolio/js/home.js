function pintarBiografia() {
  const lista = document.getElementById("timeline");
  BIOGRAFIA.forEach(function (hito) {
    const li = document.createElement("li");
    li.className = "timeline__item";
    li.innerHTML =
      '<span class="timeline__dot" aria-hidden="true">' + escaparHTML(hito.fecha) + "</span>" +
      '<div class="timeline__card">' +
        "<h3>" + escaparHTML(hito.titulo) + "</h3>" +
        "<p>" + escaparHTML(hito.texto) + "</p>" +
      "</div>";
    lista.appendChild(li);
  });
}

function iniciarCarrusel() {
  const track = document.getElementById("carrusel-track");
  const dots = document.getElementById("car-dots");
  const total = TESTIMONIOS.length;
  let actual = 0;
  let temporizador = null;

  TESTIMONIOS.forEach(function (t, i) {
    const slide = document.createElement("article");
    slide.className = "testimonio";
    slide.setAttribute("aria-label", "Testimonio " + (i + 1) + " de " + total);
    slide.innerHTML =
      "<blockquote>“" + escaparHTML(t.texto) + "”</blockquote>" +
      '<div class="testimonio__autor">' +
        '<span class="testimonio__avatar" aria-hidden="true">' + escaparHTML(t.nombre.charAt(0)) + "</span>" +
        "<span><strong>" + escaparHTML(t.nombre) + "</strong><small>" + escaparHTML(t.rol) + "</small></span>" +
      "</div>";
    track.appendChild(slide);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carrusel__dot";
    dot.setAttribute("aria-label", "Ir al testimonio " + (i + 1));
    dot.addEventListener("click", function () { irA(i, true); });
    dots.appendChild(dot);
  });

  function irA(indice, manual) {
    actual = (indice + total) % total;
    track.style.transform = "translateX(-" + actual * 100 + "%)";
    dots.querySelectorAll(".carrusel__dot").forEach(function (d, i) {
      d.setAttribute("aria-current", String(i === actual));
    });
    if (manual) reiniciarAuto();
  }

  function reiniciarAuto() {
    clearInterval(temporizador);
    temporizador = setInterval(function () { irA(actual + 1, false); }, 6000);
  }

  document.getElementById("car-prev").addEventListener("click", function () { irA(actual - 1, true); });
  document.getElementById("car-next").addEventListener("click", function () { irA(actual + 1, true); });

  const carrusel = document.getElementById("carrusel");
  carrusel.addEventListener("mouseenter", function () { clearInterval(temporizador); });
  carrusel.addEventListener("mouseleave", reiniciarAuto);

  irA(0, false);
  reiniciarAuto();
}

const SOLO_LETRAS = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]+$/;
const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SOLO_NUMEROS = /^[0-9]+$/;

const REGLAS = {
  nombre: function (v) {
    if (!v.trim()) return "El nombre es obligatorio.";
    if (!SOLO_LETRAS.test(v)) return "Solo se permiten letras.";
    if (v.length > 20) return "Máximo 20 caracteres.";
    return "";
  },
  apellidos: function (v) {
    if (!v.trim()) return "Los apellidos son obligatorios.";
    if (!SOLO_LETRAS.test(v)) return "Solo se permiten letras.";
    if (v.length > 20) return "Máximo 20 caracteres.";
    return "";
  },
  correo: function (v) {
    if (!v.trim()) return "El correo es obligatorio.";
    if (!CORREO_VALIDO.test(v.trim())) return "Escribe un correo válido (ej. nombre@dominio.com).";
    return "";
  },
  telefono: function (v) {
    if (!v.trim()) return "El teléfono es obligatorio.";
    if (!SOLO_NUMEROS.test(v)) return "Solo se permiten números.";
    if (v.length < 7) return "Debe tener al menos 7 dígitos.";
    return "";
  },
  mensaje: function (v) {
    if (!v.trim()) return "Cuéntame brevemente tu proyecto o pregunta.";
    if (v.trim().length < 10) return "Escribe al menos 10 caracteres.";
    return "";
  }
};

function mostrarError(campo, mensaje) {
  const input = document.getElementById(campo);
  const aviso = document.getElementById("err-" + campo);
  aviso.textContent = mensaje;
  input.closest(".field").classList.toggle("field--error", mensaje !== "");
  input.setAttribute("aria-invalid", String(mensaje !== ""));
}

function validarCampo(campo) {
  const mensaje = REGLAS[campo](document.getElementById(campo).value);
  mostrarError(campo, mensaje);
  return mensaje === "";
}

function enviarEmail(datos) {
  return new Promise(function (resolver, rechazar) {
    setTimeout(function () {
      try {
        const guardados = JSON.parse(localStorage.getItem("mensajes") || "[]");
        guardados.push(Object.assign({ enviado: new Date().toISOString() }, datos));
        localStorage.setItem("mensajes", JSON.stringify(guardados));
        resolver();
      } catch (e) {
        rechazar(e);
      }
    }, 900);
  });
}

function iniciarFormulario() {
  const form = document.getElementById("form-contacto");
  const boton = document.getElementById("btn-enviar");
  const gracias = document.getElementById("gracias");

  ["nombre", "apellidos"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function (e) {
      e.target.value = e.target.value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]/g, "").slice(0, 20);
    });
  });
  document.getElementById("telefono").addEventListener("input", function (e) {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  });

  Object.keys(REGLAS).forEach(function (campo) {
    document.getElementById(campo).addEventListener("blur", function () { validarCampo(campo); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    gracias.hidden = true;

    const resultados = Object.keys(REGLAS).map(validarCampo);
    if (resultados.includes(false)) {
      const primero = form.querySelector(".field--error input, .field--error textarea");
      if (primero) primero.focus();
      return;
    }

    const datos = {
      nombre: form.nombre.value.trim(),
      apellidos: form.apellidos.value.trim(),
      correo: form.correo.value.trim(),
      telefono: form.telefono.value,
      mensaje: form.mensaje.value.trim()
    };

    boton.disabled = true;
    boton.textContent = "Enviando…";

    enviarEmail(datos)
      .then(function () {
        gracias.textContent = "¡Gracias, " + datos.nombre + "! Recibí tu mensaje y te responderé muy pronto a " + datos.correo + ".";
        gracias.hidden = false;
        form.reset();
        Object.keys(REGLAS).forEach(function (campo) { mostrarError(campo, ""); });
      })
      .catch(function () {
        gracias.textContent = "No se pudo enviar el mensaje. Inténtalo de nuevo.";
        gracias.hidden = false;
      })
      .finally(function () {
        boton.disabled = false;
        boton.textContent = "Enviar email";
      });
  });
}

pintarBiografia();
iniciarCarrusel();
iniciarFormulario();
