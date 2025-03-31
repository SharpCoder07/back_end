
import dotenv from 'dotenv';
import path from 'path';

const envPath = path.resolve(__dirname, "../../.env");
dotenv.config({ path: envPath });

export default {
    ENV: process.env.ENVIRONMENT,
    PORT: process.env.PORT,
    DB_USERNAME: process.env.DB_USERNAME,
    DB_PASSWORD: process.env.DB_PASSWORD,
    DB_HOST: process.env.DB_HOST,
    DB_DATABASE: process.env.DB_DATABASE,
    DB_PORT: process.env.DB_PORT,
    SALT_ROUND: Number(process.env.SALT_ROUND)
}