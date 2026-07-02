const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");

async function connectDB() {

    const db = await open({
        filename: "./jobs.db",
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT,
            company TEXT,
            location TEXT
        );

        CREATE TABLE IF NOT EXISTS users (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            name TEXT,

            email TEXT UNIQUE,

            password TEXT

        );
    `);

    console.log("Database Connected!");

    return db;
}

module.exports = connectDB;