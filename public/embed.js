/* Birthly × Little Bellies class schedule embed — v1.6 (new brand palette + Montserrat + strikethrough discount price) */
(function () {
  "use strict";

  // Second time zone shown next to the main (Eastern) time
  var PACIFIC_TZ = "America/Los_Angeles";

  var COPY = {
    English: {
      locale: "en-US",
      english: "English",
      spanish: "Español",
      allShort: "All",
      book: "Book this class",
      pickDate: "Select a highlighted date to see class times",
      noDates: "No dates scheduled right now.",
      loading: "Loading classes…",
      failed: "Class times are unavailable right now.",
      askAbout: "Ask about this class",
      free: "Free",
      and: "&",
      weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
    },
    Spanish: {
      locale: "es-US",
      english: "English",
      spanish: "Español",
      allShort: "Todas",
      book: "Reservar esta clase",
      pickDate: "Selecciona una fecha marcada para ver el horario",
      noDates: "No hay fechas programadas.",
      loading: "Cargando clases…",
      failed: "Los horarios no están disponibles en este momento.",
      askAbout: "Consultar sobre esta clase",
      free: "Gratis",
      and: "y",
      weekdays: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"]
    }
  };

  var CSS = [
    ".bec{--bg:#FFFFFF;--ink:#5E3F3F;--rose:#B8878A;--btn-start:#C9899A;--btn-end:#A2566F;",
    "--btn-grad:linear-gradient(135deg,#C9899A 0%,#A2566F 100%);",
    "--btn-grad-hover:linear-gradient(135deg,#B87687 0%,#8E465E 100%);",
    "--accent:#EDE9E3;--accent-soft:#F7F5F2;--muted:#7E6565;--rule:#E3DDD5;--
