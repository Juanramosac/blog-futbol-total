# Fútbol Total ⚽

Blog sobre leyendas históricas del fútbol (Pelé, Maradona, Cruyff, Beckenbauer y Di Stéfano),
hecho con HTML, Bootstrap 5 (CDN) y un poco de JavaScript.

**Autor:** Juan Ramos (proyecto individual).

Las fotos de los jugadores se enlazan desde Wikimedia Commons (licencias libres).

## Páginas

- `index.html` – Inicio: banner de bienvenida, artículos con foto sobre cada leyenda y una tarjeta
  "¿Sabías que...?" con datos curiosos al azar (`datos.js`).
- `about.html` – Quiénes somos: acordeón de Bootstrap con quién soy y por qué existe el proyecto.
- `contact.html` – Contacto: formulario con correo y mensaje que muestra una alerta al enviar.

## Paleta de colores

Usamos solo colores de Bootstrap para que el sitio sea coherente:

| Color | Clase de Bootstrap | Dónde se usa | Por qué |
|-------|--------------------|--------------|---------|
| Verde | `success` | Títulos, cabeceras de tarjetas, botón | El césped del campo |
| Negro | `dark` | Navbar y pie de página | Contraste y aspecto de marcador |
| Amarillo | `warning` | Logo, etiquetas, títulos del pie | Acento, como una tarjeta amarilla |
| Gris claro | `light` | Fondo de la página | Descansa la vista y hace resaltar el contenido |

## Cuadrícula

Todas las páginas usan una fila con tres columnas (`col-md-3`, `col-md-6`, `col-md-3`):
la del medio es la más grande. El pie de página va en su propia fila.
