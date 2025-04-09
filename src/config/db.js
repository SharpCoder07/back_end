const { Console } = require('console');
const dotenv = require('dotenv');
const path = require('path');

const envPath = path.resolve(__dirname, "../../.env");
console.log("====environment path", envPath)
dotenv.config({ path: envPath });

module.exports = {
    [process.env.ENVIRONMENT]: {
      "username": process.env.DB_USERNAME || "root",
      "password": process.env.DB_PASSWORD || "root",
      "database": process.env.DB_DATABASE || "wroffy_crm",
      "host": process.env.DB_HOST || "db",
      "dialect": process.env.DB_DIALECT || "mysql",
      "dialectOptions": {
        "bigNumberStrings": true
      },
      "migrationStorageTableName": "migrations"
    },

}