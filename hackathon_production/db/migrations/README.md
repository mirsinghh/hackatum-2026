# Migraciones
`db/init/001_init.sql` se ejecuta automáticamente solo al crear un volumen nuevo de PostgreSQL.
Para cambios posteriores, crear scripts versionados y aplicar con revisión humana y backup previo.
Nunca borrar volúmenes de producción para ejecutar de nuevo los scripts de inicialización.
