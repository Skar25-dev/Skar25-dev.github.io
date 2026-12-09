// Botón de idioma: cambia el atributo lang de <html>; el CSS muestra solo los textos de ese idioma.
(function () {  
  var html = document.documentElement;
  var button = document.getElementById("lang");

  function read() {
    try { return localStorage.getItem("lang"); } catch (e) { return null; }
  }
  function save(lang) {
    try { localStorage.setItem("lang", lang); } catch (e) { /* sin almacenamiento: no pasa nada */ }
  }
  function apply(lang) {
    html.lang = lang;
    button.textContent = lang === "es" ? "EN" : "ES";
  }

  var saved = read();
  var browser = (navigator.language || "es").toLowerCase().indexOf("es") === 0 ? "es" : "en";
  apply(saved === "es" || saved === "en" ? saved : browser);

  button.addEventListener("click", function () {
    var next = html.lang === "es" ? "en" : "es";
    apply(next);
    save(next);
  });
})();