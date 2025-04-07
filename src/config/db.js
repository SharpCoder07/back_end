const dotenv = require('dotenv');
const path = require('path');

const envPath = path.resolve(__dirname, "../../.env");
console.log("Loaded ENV from:", envPath);
dotenv.config({ path: envPath });
console.log("ENVIRONMENT:", process.env.ENVIRONMENT);
console.log("DIALECT:", process.env.DB_DIALECT);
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
