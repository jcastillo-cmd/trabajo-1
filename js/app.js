document.addEventListener("DOMContentLoaded", () => {
  // === 1. COMPARTIDO: Buscador superior ===
  const btnSearch = document.getElementById("btn-search");
  const searchBar = document.getElementById("search-bar");
  const searchInput = document.getElementById("search-input");

  if (btnSearch && searchBar) {
    btnSearch.addEventListener("click", () => {
      searchBar.classList.toggle("hidden");
      if (!searchBar.classList.contains("hidden") && searchInput) {
        searchInput.focus();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase();
      const cards = document.querySelectorAll(".offer-card");
      cards.forEach((card) => {
        const title = (card.dataset.title || "").toLowerCase();
        card.style.display = title.includes(query) ? "block" : "none";
      });
    });
  }

  // === 2. PANTALLA 1 (index.html): Explica en simple ===
  const btnExplica = document.getElementById("btn-explica");
  if (btnExplica) {
    const explainOptions = document.getElementById("explain-options");
    const optTexto = document.getElementById("opt-texto");
    const optAudio = document.getElementById("opt-audio");
    const aiDot = document.getElementById("ai-dot");
    const aiMessage = document.getElementById("ai-message");
    const btnEscuchar = document.getElementById("btn-escuchar");
    const btnApagar = document.getElementById("btn-apagar");
    const desc1 = document.getElementById("desc-1");
    const desc2 = document.getElementById("desc-2");

    const textos = {
      original1: desc1 ? desc1.textContent.trim() : "",
      original2: desc2 ? desc2.textContent.trim() : "",
      simple1: "En simple: Crearás páginas web desde casa para que se vean bien en celulares. Cierra en 3 días.",
      simple2: "En simple: Ayudarás a tus compañeros con problemas de computadora e internet en oficina y casa. Cierra en 8 días.",
      resumenIA: "Tienes 2 ofertas disponibles. La más urgente es de Practicante Web y cierra en 3 días. La de Soporte TI cierra en 8 días."
    };

    btnExplica.addEventListener("click", () => {
      explainOptions?.classList.toggle("hidden");
    });

    optTexto?.addEventListener("click", () => {
      optTexto.classList.add("selected");
      optAudio?.classList.remove("selected");
      if (desc1) desc1.textContent = textos.simple1;
      if (desc2) desc2.textContent = textos.simple2;
      aiDot?.classList.add("active");
      if (aiMessage) aiMessage.textContent = textos.resumenIA;
    });

    optAudio?.addEventListener("click", () => {
      optAudio.classList.add("selected");
      optTexto?.classList.remove("selected");
      aiDot?.classList.add("active");
      if (aiMessage) aiMessage.textContent = "🔊 Leyendo explicación simple: " + textos.resumenIA;
      hablarTexto(textos.resumenIA, aiMessage);
    });

    btnEscuchar?.addEventListener("click", () => {
      aiDot?.classList.add("active");
      if (aiMessage) aiMessage.textContent = "🔊 Escuchando: " + textos.resumenIA;
      hablarTexto(textos.resumenIA, aiMessage);
    });

    btnApagar?.addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      aiDot?.classList.remove("active");
      optTexto?.classList.remove("selected");
      optAudio?.classList.remove("selected");
      if (desc1) desc1.textContent = textos.original1;
      if (desc2) desc2.textContent = textos.original2;
      if (aiMessage) {
        aiMessage.textContent = "Asistente apagado. Pulsa 'Explica en simple' o 'Escuchar' cuando me necesites.";
      }
    });
  }

  // === 3. PANTALLA 2 (postulacion.html): Mis Postulaciones ===
  const btnEnviarCv = document.getElementById("btn-enviar-cv");
  if (btnEnviarCv) {
    const successBanner = document.getElementById("success-banner");
    const aiMessage = document.getElementById("ai-message");
    const aiButtons = document.querySelectorAll(".btn-ai-option");

    btnEnviarCv.addEventListener("click", () => {
      successBanner?.classList.remove("hidden");
      btnEnviarCv.textContent = "CV Enviado";
      btnEnviarCv.disabled = true;
    });

    const respuestasIA = {
      perfil: "🎯 Según tu perfil de Desarrollo Web, tienes 92% de compatibilidad con 'Frontend Junior en TechPeru' y 'Maquetador UI Remoto'.",
      requisitos: "❓ Para este puesto piden HTML, CSS, JavaScript básico y disponibilidad de 30 horas semanales. ¡Cumples con todos los requisitos!",
      preferencias: "⚙️ Preferencias actuales: Modalidad Remota/Híbrida · Jornada Part-time · Alertas activas por correo."
    };

    aiButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        aiButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const accion = btn.dataset.action;
        if (aiMessage && respuestasIA[accion]) {
          aiMessage.textContent = respuestasIA[accion];
        }
      });
    });
  }

  // === 4. PANTALLA 3 (comparar.html): Comparador de Ofertas ===
  const btnCompararOfertas = document.getElementById("btn-comparar-ofertas");
  if (btnCompararOfertas) {
    const checkboxes = document.querySelectorAll(".offer-checkbox");
    const selectedCount = document.getElementById("selected-count");
    const aiComparatorBox = document.getElementById("ai-comparator-box");
    const aiSummaryText = document.getElementById("ai-summary-text");
    const btnModoTexto = document.getElementById("btn-modo-texto");
    const btnModoAudio = document.getElementById("btn-modo-audio");

    const resumenHTML =
      "Te conviene más <strong>Desarrollador Frontend Junior</strong>: paga S/ 300 más al mes, es 100% remoto con bono de internet y se alinea directo con tu perfil web aunque te falte React.";

    const resumenPlano =
      "Te conviene más Desarrollador Frontend Junior: paga mil ochocientos soles al mes, es trescientos soles más que la otra oferta, es cien por ciento remoto con bono de internet y se alinea directo con tu perfil web, aunque te falte experiencia en React.";

    checkboxes.forEach((chk) => {
      chk.addEventListener("change", () => {
        const card = chk.closest(".offer-card");
        card?.classList.toggle("selected", chk.checked);
        if (selectedCount) {
          selectedCount.textContent = document.querySelectorAll(".offer-checkbox:checked").length;
        }
      });
    });

    btnCompararOfertas.addEventListener("click", () => {
      const total = document.querySelectorAll(".offer-checkbox:checked").length;
      if (total < 2) {
        if (aiSummaryText) {
          aiSummaryText.innerHTML =
            "⚠️ Selecciona las <strong>2 ofertas</strong> con el check para ver la comparación completa.";
        }
        return;
      }

      if (aiSummaryText) aiSummaryText.innerHTML = resumenHTML;
      if (aiComparatorBox) {
        aiComparatorBox.scrollIntoView({ behavior: "smooth", block: "center" });
        aiComparatorBox.classList.add("highlight-box");
        setTimeout(() => aiComparatorBox.classList.remove("highlight-box"), 1200);
      }
    });

    btnModoTexto?.addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      btnModoTexto.classList.add("active");
      btnModoAudio?.classList.remove("active");
      if (aiSummaryText) aiSummaryText.innerHTML = resumenHTML;
    });

    btnModoAudio?.addEventListener("click", () => {
      btnModoAudio.classList.add("active");
      btnModoTexto?.classList.remove("active");
      if (aiSummaryText) {
        aiSummaryText.innerHTML = "🔊 <em>Reproduciendo resumen:</em> " + resumenHTML;
      }

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(resumenPlano);
        utterance.lang = "es-ES";
        utterance.onend = () => {
          btnModoAudio.classList.remove("active");
          btnModoTexto?.classList.add("active");
          if (aiSummaryText) aiSummaryText.innerHTML = resumenHTML;
        };
        window.speechSynthesis.speak(utterance);
      }
    });
  }

  // Función auxiliar segura para síntesis de voz
  function hablarTexto(texto, elementoMensaje) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(texto);
      utterance.lang = "es-ES";
      utterance.onend = () => {
        if (elementoMensaje) elementoMensaje.textContent = texto;
      };
      window.speechSynthesis.speak(utterance);
    }
  }
});