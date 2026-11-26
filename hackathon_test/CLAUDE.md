# Reglas compartidas para Claude Code
- Proyecto hackathon: PostgreSQL, FastAPI, Express, HTML/CSS/TypeScript puro.
- No introducir frameworks frontend sin decisión explícita del equipo.
- TEST y PROD son entornos independientes. No copiar datos ni credenciales entre ellos.
- Nunca ejecutar operaciones destructivas, borrar volúmenes o desplegar en PROD sin aprobación humana.
- Mantener `/health`, `/api/test`, documentación y tests al modificar APIs.
- Priorizar MVP, cambios pequeños y pruebas en TEST.
- No incluir secretos en Git, prompts, logs o documentación.
- Skills comunitarias son candidatas: revisar código y permisos antes de instalar.
