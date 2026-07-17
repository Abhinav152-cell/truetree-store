const bcrypt = require("bcryptjs");
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "u707898017_truetree2",
  password: "Truetree@2026!",
  database: "u707898017_truetree2"
});

(async () => {
  const newPassword = "Admin@123";

  const hash = await bcrypt.hash(newPassword, 10);

  db.query(
    "UPDATE users SET password=? WHERE email=?",
    [hash, "pal.mayank4141@gmail.com"],
    (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("✅ Admin password reset successfully.");
        console.log("New Password:", newPassword);
      }
      db.end();
    }
  );
})();