// Formulario de contacto: al enviarlo, mostramos una alerta de Bootstrap
const formulario = document.getElementById("formContacto");
const contenedorAlerta = document.getElementById("alerta");

formulario.addEventListener("submit", function (evento) {
  // Evita que la página se recargue (no tenemos servidor que reciba el mensaje)
  evento.preventDefault();

  // Mostramos una alerta de Bootstrap que se puede cerrar con la "X".
  // Usamos "=" (no "+=") para que una alerta nueva reemplace a la anterior.
  contenedorAlerta.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      <strong>¡Mensaje enviado!</strong> Gracias por escribirnos, te responderemos pronto.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Cerrar"></button>
    </div>`;

  // Vaciamos los campos para que el usuario vea que se envió
  formulario.reset();
});
