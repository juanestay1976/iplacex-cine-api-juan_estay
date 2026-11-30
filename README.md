API REST Express para administración de películas favoritas de empleados de IPLACEX

## Despliegue

Repositorio público: `iplacex-cine-api-juan_estay`. Rama principal: `main`.

Render: Web Service, instancia Free, región Frankfurt (EU Central).

Build: `npm install`. Inicio: `node server.js`.

Node.js: 22.x.

Consulta: `GET /api/peliculas`.

## Configuración

Crear en Render la variable secreta `MONGODB_URI` con la cadena completa del clúster correspondiente. No publicar credenciales en GitHub. El puerto se obtiene de `PORT`.

Agregar a Atlas todos los rangos de salida indicados por Render para este servicio, con comentarios `IP #n API REST Express en Render`.
