const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "srv1111.hstgr.io",
  user: "u707898017_truetree_user",
  password: process.env.DB_PASSWORD,
  database: "u707898017_truetree",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
pool.getConnection((err, connection) => {
  if (err) {
    console.error("DB ERROR:");
    console.error(err);
    return;
  }

  console.log("DB CONNECTED");
  connection.release();
});
module.exports = pool;
