import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "vertrigo",
  database: "next_db",
});

export default db;