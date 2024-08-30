import mysql from 'mysql2/promise';

export default async () => {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    if (!connection) {
        throw new Error('Failed to connect to the database');
    } else {
        console.log('Connected to the database');
    }
    return connection;
}