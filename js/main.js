/* ============================================================
   Yvága · interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---- Preloader ---- */
  window.addEventListener("load", function () {
    var pre = document.getElementById("preloader");
    if (pre) setTimeout(function () { pre.classList.add("is-done"); }, 500);
  });

  /* ---- Sticky nav state ---- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (window.scrollY > 40) nav.classList.add("is-scrolled");
    else nav.classList.remove("is-scrolled");
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu ---- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---- Animated counters ---- */
  var counted = false;
  var runCounters = function () {
    if (counted) return;
    var stats = document.querySelectorAll(".stat__num[data-count]");
    if (!stats.length) return;
    var first = stats[0].getBoundingClientRect();
    if (first.top < window.innerHeight && first.bottom > 0) {
      counted = true;
      stats.forEach(function (el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var start = null;
        var dur = 1400;
        var step = function (ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }
  };
  window.addEventListener("scroll", runCounters, { passive: true });
  runCounters();

  /* ---- Booking form → WhatsApp ---- */
  // Número de WhatsApp del spa (formato internacional, solo dígitos).
  var WHATSAPP_NUMBER = "59170012345";

  var form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("formNote");
      var name = form.querySelector("#nombre").value.trim();
      var phone = form.querySelector("#telefono").value.trim();
      var ritual = form.querySelector("#ritual").value.trim();
      var fecha = form.querySelector("#fecha").value.trim();
      var notas = form.querySelector("#notas").value.trim();

      if (!name || !phone) {
        note.hidden = false;
        note.textContent = "Por favor completa tu nombre y WhatsApp para continuar.";
        note.style.color = "#b8734f";
        return;
      }

      // Arma el mensaje de WhatsApp con los datos de la reserva.
      var lines = [
        "Hola Bem Estar Life 🌿 Quisiera solicitar una reserva:",
        "",
        "• Nombre: " + name,
        "• WhatsApp: " + phone
      ];
      if (ritual) lines.push("• Ritual: " + ritual);
      if (fecha)  lines.push("• Fecha preferida: " + fecha);
      if (notas)  lines.push("• Notas: " + notas);
      lines.push("", "¡Gracias!");

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");

      note.hidden = false;
      note.style.color = "";
      note.textContent = "Abriendo WhatsApp para enviar tu solicitud, " + name.split(" ")[0] + "…";
    });
  }

  /* ---- Footer year ---- */
  var y = new Date().getFullYear();
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = y; });
})();
