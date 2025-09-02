FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

COPY ../.env .env
# RUN npm run build

ENV EXPOSE=3001

ENV EXPOSE=3000

# CMD ["sh", "-c", "npm run migrate && npm run start:dev"]