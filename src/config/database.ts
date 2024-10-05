import { Sequelize } from "sequelize-typescript";
import config from  "./config";
import User from "../models/user";

const database = new Sequelize({
    dialect: 'mysql',
    database: config.DB_DATABASE || "database",
    username: config.DB_USERNAME || "root",
    password: config.DB_PASSWORD,
    storage: ':memory:',
    models: [User]
});
export default database;