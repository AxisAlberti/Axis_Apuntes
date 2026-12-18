(function () {
  var activos = document.querySelectorAll(".md-sidebar--primary .md-nav__link--active[href='./']");
  activos.forEach(function (a) { a.setAttribute("data-ruta", window.location.pathname); });
})();
