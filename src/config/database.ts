import { Sequelize } from "sequelize-typescript";
import config from  "./config";
import Models from "../models";

const database = new Sequelize({
    dialect: 'mysql',
    database: config.DB_DATABASE || "database",
    port: Number(config.DB_PORT) || 3306, // ✅ Port ensure karein ki number ho
    username: config.DB_USERNAME || "root",
    password: config.DB_PASSWORD,
    host: config.DB_HOST || "db",
    timezone: "+05:30",
    logging: false,
    models: Object.values(Models), // ✅ Models ko import karein
});
export default database;