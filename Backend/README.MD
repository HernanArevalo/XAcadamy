# Backend

1. Clonar repositorio
2. Ejecutar el comando `npm install` o `npm i`
3. Crear un archivo `.env` basandose en el archivo `.env.template`
4. Ejecutar el proyecto con `node app.js`

## Ejecutar la migracion de tablas

- `npx sequelize-cli migration:generate --name <nombre>` : Comando para generar migracion

- `npx sequelize-cli seed:generate --name <nombre>` : Comando para generar seeder

- `npx sequelize-cli db:migrate` : Comando para ejecutar migracion

- `npx sequelize-cli db:seed:all` : comando para ejecutar seeder
