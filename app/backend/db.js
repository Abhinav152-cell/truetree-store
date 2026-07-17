
require("dotenv").config();

const mysql = require("mysql2");

console.log("HOST:", process.env.DB_HOST);
console.log("USER:", process.env.DB_USER);
console.log("DATABASE:", process.env.DB_NAME);
console.log("PORT:", process.env.DB_PORT);
console.log(
  "PASSWORD LENGTH:",
  process.env.DB_PASSWORD ? process.env.DB_PASSWORD.length : 0
);

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 3306,
});

pool.getConnection((err, conn) => {

  if (err) {
    console.error("DATABASE CONNECTION FAILED");
    console.error(err);
    return;
  }

  console.log("TRUE TREE DB TEST VERSION 1");

  conn.query("SELECT NOW() AS currentTime", (err, rows) => {

    if (err) {
      console.error("QUERY FAILED");
      console.error(err);
    } else {
      console.log(rows);
    }

    conn.release();

  });

});

module.exports = pool;