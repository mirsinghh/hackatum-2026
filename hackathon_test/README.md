# Hackathon starter
Servicios: PostgreSQL, FastAPI, Express y HTML/CSS/TypeScript (Vite para compilar, sin framework).
## Inicio
0. Abrir Docker Desktop
1. Copia `.env.example` a `.env` y cambia la contraseña.
2. `docker compose --env-file .env up -d --build` o este otro si el compose no funciona: `docker-compose --env-file .env up -d --build`
3. Abre el frontend en `http://localhost:5173` (TEST) o `http://localhost:6173` (PROD).
4. APIs: `/api/test`, `/health`; Python Swagger `/docs`; Node Swagger `/docs`.
5. Logs: `docker compose --env-file .env logs -f`
6. Parar: `docker compose --env-file .env down` (sin `-v`).
## Entornos
Cada ZIP lleva su `.env.example` y puertos propios. Los proyectos Compose tienen nombres distintos y volúmenes separados.
TEST: frontend 5173, Python 8000, Node 3000.
PROD: frontend 6173, Python 8100, Node 3100.
Para cambiar la URL/puertos, reconstruye frontend (`docker compose up -d --build`).
Cada portátil tiene su propia base de datos; GitHub sincroniza código, no datos.
Los scripts en `db/init` se ejecutan solo cuando se crea por primera vez el volumen PostgreSQL.
No eliminar volúmenes de PROD para aplicar migraciones.
## Flujo de equipo
Ramas feature/* -> develop (TEST) -> main (PROD); probar antes de promocionar.
Producción local es una simulación de despliegue; no está endurecida para Internet.
Cloud (Vercel/VPS/AWS/infraestructura hackathon): pendiente.
## Validación
`curl http://localhost:8000/api/test` y `curl http://localhost:3000/api/test` para TEST.
`curl http://localhost:8100/api/test` y `curl http://localhost:3100/api/test` para PROD.
Ambos deben devolver `rows` con un registro.
