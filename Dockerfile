FROM node:20.13.1-buster-slim

WORKDIR /app

COPY . .

RUN npm i

EXPOSE 4000

# Comando para ejecutar el servidor
CMD ["npm", "run", "prod", "--host", "0.0.0.0"]