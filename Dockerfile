FROM node:20

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

# RUN npm run build

ENV EXPOSE 3001

ENV EXPOSE 3000

CMD ["sh", "-c", "npx sequelize-cli db:migrate && npm start"]