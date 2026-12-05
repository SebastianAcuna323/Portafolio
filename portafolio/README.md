# Mi portafolio personal

Este es mi proyecto final de Fundamentos web. Es una página web que sirve como mi portafolio: ahí cuento quién soy, muestro los proyectos en los que he trabajado y dejo un formulario para que me puedan escribir.

Lo hice yo mismo con HTML, CSS y JavaScript, sin usar librerías ni programas extra.

**Autor:** Sebastian Acuña
**Correo:** sebsg203@gmail.com

---

## 1. Descripción de las vistas

La página tiene tres vistas (tres páginas). En todas aparece arriba un menú para moverse entre ellas y abajo un pie de página con mi correo y mis redes sociales.

### Home

Es la página de inicio. Tiene dos partes:

- **Presentación y biografía:** arriba aparece mi nombre, un logo de desarrollo de software, una descripción corta de mi perfil y dos botones: uno para ir a mis proyectos y otro para ir al formulario de contacto. Más abajo hay una línea de tiempo con lo que he hecho desde que entré a la universidad en 2023 (salvo el ingreso a la universidad, los demás hitos son hipotéticos, inventados como ejemplo para este proyecto).
- **Formulario de contacto y testimonios:** un formulario para que cualquier persona me escriba su pregunta o me cuente de un proyecto. Cuando lo envía correctamente le sale un mensaje de agradecimiento. Debajo están los testimonios, que son comentarios de compañeros sobre cómo es trabajar conmigo (son hipotéticos, los inventé solo como ejemplo para este proyecto).

### Proyectos

Aquí están los proyectos que he hecho (24 en total; son hipotéticos, los inventé solo como ejemplo para este proyecto). Se muestran en tarjetas, de 10 en 10, y se puede pasar de una página a otra. Arriba hay filtros para buscar por nombre, por categoría y por fecha. Cada tarjeta tiene un botón «Ver detalle» que abre un panel al lado con toda la información del proyecto.

### Propuesta de valor

Es una página libre donde cuento quién soy fuera de la programación. Ahí hablo de mi equipo de fútbol y de lo que me ha enseñado sobre trabajar con otras personas (toda esta información es hipotética, la inventé solo como ejemplo para este proyecto). Tiene un mensaje principal con tres números y tres pestañas para ver más detalles: el equipo, los entrenamientos y los torneos.

---

## 2. Qué debe tener cada vista

### En todas las vistas

- Un menú arriba para ir a Home, Proyectos y Propuesta de valor.
- Un pie de página con mi nombre, correo, ciudad y enlaces a mis redes sociales (Instagram, LinkedIn y GitHub).
- Que se vea bien tanto en computador como en celular.

### Home

- Mi nombre como título, un logo de desarrollo de software y la descripción de mi perfil.
- Un botón para ir a los proyectos y otro para ir al formulario.
- Una línea de tiempo con mi biografía.
- Un formulario con nombre, apellidos, correo, teléfono y un espacio para escribir la consulta, con su botón de enviar.
- Un mensaje de agradecimiento cuando se envía.
- Mínimo cinco testimonios (hay seis).

### Proyectos

- Un título y mínimo 20 proyectos (hay 24).
- Cada proyecto con 8 datos: nombre, categoría, cliente, fecha, tecnología, presupuesto, integrantes y descripción.
- En cada tarjeta se ven 5 de esos datos y los otros 3 aparecen en el panel de detalle.
- Máximo 10 proyectos por página, con botones para cambiar de página.
- Un botón «Ver detalle» en cada proyecto que abre un panel al lado.
- Mínimo dos filtros que funcionen juntos (hay tres: nombre, categoría y fecha).
- Un botón para filtrar y otro para limpiar los filtros.

### Propuesta de valor

- Un título.
- Una sección principal con mi mensaje.
- Una sección secundaria con más detalles.
- El pie de página.

---

## 3. Cómo está organizado el proyecto

Para que sea fácil de entender, lo dividí en partes:

- **Las tres páginas** (`index.html`, `proyectos.html` y `propuesta.html`): son lo que se ve en pantalla, una por cada vista.
- **El diseño** (`css/index.css`, `css/proyectos.css` y `css/propuesta.css`): cada página tiene su propia hoja de estilos, con los colores, tamaños y la forma en que se acomoda todo. Las tres usan los mismos colores y tipografía para que se vean parecidas.
- **El funcionamiento** (carpeta `js`): cada página tiene su archivo para que los botones, el formulario y los filtros hagan lo que deben.
- **Los datos** (`js/data.js`): aquí están escritos mi perfil, mi biografía, las redes, los testimonios y los 24 proyectos. Si quiero cambiar un texto, lo cambio en este archivo y se actualiza en toda la página.
- **La imagen** (`assets/logo.svg`): es el logo de desarrollo de software que aparece en la presentación del Home.

Cómo funcionan las partes principales:

- **El formulario:** revisa lo que la persona escribe. Los nombres solo aceptan letras (máximo 20), el correo tiene que verse como un correo y el teléfono solo acepta números. Si algo está mal, aparece un aviso debajo del campo. Si todo está bien, sale el mensaje de agradecimiento.
- **Los testimonios:** cambian solos cada pocos segundos y también se pueden mover con las flechas o los puntos.
- **Los filtros:** se pueden usar solos o todos a la vez. Si se usan varios, solo salen los proyectos que cumplen todo. Si la fecha «desde» es mayor que la fecha «hasta», aparece un aviso.
- **El panel de detalle:** se abre al pulsar «Ver detalle» y se cierra con la X, haciendo clic afuera o con la tecla Esc.
- **Las pestañas** de la propuesta de valor se cambian con el mouse o con las flechas del teclado.

---

## 4. Cómo poner en funcionamiento el proyecto

No hay que instalar nada. Solo se necesita un navegador (Chrome, Edge o Firefox).

1. Descargar el proyecto. Si se tiene Git, se puede clonar el repositorio:

   ```
   git clone <URL-DEL-REPOSITORIO>
   ```

   También se puede descargar como ZIP desde GitHub y descomprimir.

2. Abrir la carpeta del proyecto y hacer doble clic en el archivo `index.html`. Se abre la página en el navegador.

3. Usar el menú de arriba para ir a las otras vistas.

Para comprobar que todo funciona:

- **Home:** probar el formulario vacío (muestra avisos), luego llenarlo bien y enviarlo (sale el agradecimiento).
- **Proyectos:** cambiar de página, usar los filtros solos y juntos, pulsar «Limpiar filtros» y abrir un «Ver detalle».
- **Propuesta de valor:** cambiar entre las tres pestañas.

Los proyectos y los mensajes que se envían quedan guardados en el navegador. Si se quieren borrar, se puede abrir las herramientas del navegador con F12, entrar a *Application* → *Local Storage* y eliminar `proyectos` y `mensajes`.

Para cambiar mis datos o los proyectos, se edita el archivo `js/data.js`. Si se cambian los proyectos, hay que cambiar también el número de versión (`VERSION_DATOS`) que está al inicio de `js/proyectos.js`, para que el navegador cargue los nuevos.
