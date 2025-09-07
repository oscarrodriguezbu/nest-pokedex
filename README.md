<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

# Ejecutar en desarrollo

1. Clonar el repositorio
2. Ejecutar
```
yarn install
```
3. Tener Nest CLI instalado
```
npm i -g @nestjs/cli
```

4. Levantar la base de datos
```
docker-compose up -d
```

5. Clonar el archivo ```.env.template``` y renombar la copia a ```
.env```

6. Llenar las variables de entorno definidas en el ```.env```

7. Ejecutar la aplicación en dev:
```
yarn start:dev
```

8. Reconstruir la base de datos con la semilla
```
http://localhost:3000/api/v2/seed
```

## Stack usado
* MongoDB
* Nest


# Production Build con la aplicación dockerizada:
1. Crear el archivo ```.env.prod```
2. Llenar las variables de entorno de prod
3. Crear la nueva imagen por primera vez
```
docker-compose -f docker-compose.prod.yaml --env-file .env.prod up --build
```
4. Correr la imagen despues de la segunda vez:
```
docker-compose -f docker-compose.prod.yaml --env-file .env.prod up -d
```


# Notas
Heroku redeploy sin cambios: (Por si se despliega en Heroku)
```
git commit --allow-empty -m "Tigger Heroku deploy"
git push heroku <master|main>
```

# Screenshots

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232822.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232845.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232900.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232915.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232931.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20232949.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20233021.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20233038.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-06%20233340.png)

![screenshot](screenshots/Captura%20de%20pantalla%202025-09-07%20003912.png)



