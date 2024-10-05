"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_typescript_1 = require("sequelize-typescript");
const config_1 = __importDefault(require("./config"));
const user_1 = __importDefault(require("../models/user"));
const database = new sequelize_typescript_1.Sequelize({
    dialect: 'mysql',
    database: config_1.default.DB_DATABASE || "database",
    username: config_1.default.DB_USERNAME || "root",
    password: config_1.default.DB_PASSWORD,
    storage: ':memory:',
    models: [user_1.default]
});
exports.default = database;
//# sourceMappingURL=database.js.map