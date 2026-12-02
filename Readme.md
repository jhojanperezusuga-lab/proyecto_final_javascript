PROYECTO FINAL: SISTEMA DE SEGUIMIENTO DE MANTENIMIENTO

INTEGRANTES:
1. [Miguel Sanchez Uribe]
2. [Juan Pablo Gonzales Varga]
3. [Jhojan Enrique Perez Usuga]

DESCRIPCIÓN DEL PROYECTO
El sistema permite registrar y consultar solicitudes de mantenimiento de equipos.
Cada solicitud guarda un código, el nombre del equipo, el tipo de equipo, las horas
estimadas y el nivel de impacto. Con el nivel se calcula la prioridad y, con el tipo
y las horas, se calcula el costo.

FLUJO DEL SISTEMA
1. El usuario completa el formulario con los datos de una solicitud.
2. El sistema valida que los campos estén completos, que las horas sean un entero
   mayor que cero, que el nivel sea un entero entre 1 y 5 y que el código no se repita.
3. El sistema calcula la prioridad y el costo, y guarda la solicitud en un arreglo.
4. La solicitud aparece en la tabla y en la lista de equipos registrados.
5. El usuario puede filtrar las solicitudes por prioridad o buscar una por su código.
6. El resumen muestra el total de solicitudes, las prioridades altas, las horas y el costo.
7. El usuario puede limpiar todos los registros.

FUNCIONALIDADES
- Registrar solicitudes de mantenimiento.
- Validar los datos ingresados.
- Evitar códigos repetidos.
- Calcular prioridad y costo.
- Mostrar las solicitudes en una tabla.
- Filtrar solicitudes por prioridad usando filter().
- Buscar una solicitud por código usando find().
- Mostrar los nombres registrados usando map().
- Mostrar un resumen general.
- Limpiar todos los registros.

ARCHIVOS DEL PROYECTO
- index.html: estructura de la página.
- css/estilos.css: diseño y adaptación a celulares.
- js/app.js: funcionamiento del sistema.
- Readme.md: información y explicación del proyecto.

