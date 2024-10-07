import fs from 'fs';
import path from 'path';
import { Sequelize, DataTypes } from 'sequelize';
import { env } from 'process';
import config from '../config/database.json';

const basename = path.basename(__filename);
const envName = env.NODE_ENV || 'development';
const envConfig = config[envName];
const db: { [key: string]: any } = {};

let sequelize: Sequelize;
if (envConfig.use_env_variable) {
  sequelize = new Sequelize(env[envConfig.use_env_variable], envConfig);
} else {
  sequelize = new Sequelize(
    envConfig.database,
    envConfig.username,
    envConfig.password,
    envConfig
  );
}

fs.readdirSync(__dirname)
  .filter(file => {
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach((file: string) => {
    const model = require(path.join(__dirname, file))(sequelize, DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach((modelName: string) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;

