// Navbar y pie de página compartidos por todas las páginas.
// Así, si cambio un enlace o un dato del pie, solo lo cambio aquí.
//
// Cada página indica en su <body> dos cosas:
//   data-raiz   -> la ruta hasta la carpeta principal ("./" o "../")
//   data-pagina -> qué página es, para marcar su enlace como activo

const raiz = document.body.dataset.raiz;
const paginaActual = document.body.dataset.pagina;

const enlaces = [
  { id: "inicio", texto: "Inicio", ruta: "index.html" },
  { id: "nosotros", texto: "Quiénes somos", ruta: "paginas/quienes-somos.html" },
  { id: "contacto", texto: "Contacto", ruta: "paginas/contacto.html" },
];

function crearNavbar() {
  const items = enlaces.map(function (enlace) {
    const activo = enlace.id === paginaActual;
    return `
      <li class="nav-item">
        <a class="nav-link ${activo ? "active" : ""}" ${activo ? 'aria-current="page"' : ""}
          href="${raiz}${enlace.ruta}">${enlace.texto}</a>
      </li>`;
  }).join("");

  return `
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container">
        <a class="navbar-brand fw-bold text-warning" href="${raiz}index.html">⚽ Fútbol Total</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu"
          aria-controls="menu" aria-expanded="false" aria-label="Abrir menú">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav ms-auto">${items}</ul>
        </div>
      </div>
    </nav>`;
}

function crearPie() {
  return `
    <footer class="bg-dark text-white pt-4 pb-3 mt-auto">
      <div class="container">
        <div class="row g-3">
          <div class="col-md-5">
            <p class="mb-1 fw-bold text-warning">⚽ Fútbol Total</p>
            <p class="mb-0 small text-white-50">Un blog sobre las leyendas que hicieron historia en el fútbol.</p>
          </div>
          <div class="col-md-4">
            <p class="mb-1 fw-bold text-warning">Contacto</p>
            <p class="mb-0 small">contacto@futboltotal.com</p>
            <p class="mb-0 small">Tel: 000 000 000</p>
          </div>
          <div class="col-md-3 text-md-end">
            <p class="mb-1 fw-bold text-warning">Autor</p>
            <p class="mb-0 small">Juan Ramos</p>
          </div>
        </div>
        <hr class="border-secondary">
        <p class="mb-0 small text-white-50 text-center">© 2026 Fútbol Total · Imágenes: Wikimedia Commons</p>
      </div>
    </footer>`;
}

// outerHTML reemplaza el marcador completo (<header id="navbar"> y <div id="pie">)
// por la navbar y el pie reales.
document.getElementById("navbar").outerHTML = crearNavbar();
document.getElementById("pie").outerHTML = crearPie();
