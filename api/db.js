import pg from "pg";

const db = new pg.Client({
    user: "postgres",
    host: "localhost",
    database: "blog",
    password: "student@123$",
});

db.connect();

export default db;