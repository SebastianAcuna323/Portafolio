function pintarCifras() {
  const cont = document.getElementById("cifras");
  PROPUESTA.cifras.forEach(function (c) {
    const div = document.createElement("div");
    div.className = "cifra";
    div.innerHTML = "<strong>" + escaparHTML(c.valor) + "</strong><span>" + escaparHTML(c.etiqueta) + "</span>";
    cont.appendChild(div);
  });
}

function pintarPestanas() {
  const lista = document.getElementById("tabs-lista");
  const paneles = document.getElementById("tabs-paneles");

  PROPUESTA.tabs.forEach(function (t, i) {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "tab";
    boton.id = "tab-" + t.id;
    boton.setAttribute("role", "tab");
    boton.setAttribute("aria-controls", "panel-" + t.id);
    boton.textContent = t.titulo;
    boton.addEventListener("click", function () { activar(i); });
    boton.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") activar((i + 1) % PROPUESTA.tabs.length, true);
      if (e.key === "ArrowLeft") activar((i - 1 + PROPUESTA.tabs.length) % PROPUESTA.tabs.length, true);
    });
    lista.appendChild(boton);

    const panel = document.createElement("div");
    panel.className = "tabs__panel";
    panel.id = "panel-" + t.id;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", "tab-" + t.id);
    t.items.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "valor-card";
      card.innerHTML = "<h3>" + escaparHTML(item.titulo) + "</h3><p>" + escaparHTML(item.texto) + "</p>";
      panel.appendChild(card);
    });
    paneles.appendChild(panel);
  });

  function activar(indice, moverFoco) {
    PROPUESTA.tabs.forEach(function (t, i) {
      const boton = document.getElementById("tab-" + t.id);
      const seleccionado = i === indice;
      boton.setAttribute("aria-selected", String(seleccionado));
      boton.tabIndex = seleccionado ? 0 : -1;
      document.getElementById("panel-" + t.id).hidden = !seleccionado;
      if (seleccionado && moverFoco) boton.focus();
    });
  }
  activar(0);
}

function pintarEncabezado() {
  document.getElementById("valor-eyebrow").textContent = PROPUESTA.eyebrow;
  document.getElementById("titulo-valor").textContent = PROPUESTA.titulo;
  document.getElementById("valor-texto").textContent = PROPUESTA.texto;
}

pintarEncabezado();
pintarCifras();
pintarPestanas();
