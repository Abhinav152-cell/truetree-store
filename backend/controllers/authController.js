const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
exports.signup = async (req, res) => {
  const { name, email, phone, password } = req.body;

  try {

    const hashedPassword = await bcrypt.hash(password, 10);

    db.query(
      "INSERT INTO users(name,email,phone,password) VALUES(?,?,?,?)",
      [name, email, phone, hashedPassword],
      (err, result) => {

        if (err) {

          console.log("MYSQL ERROR:", err);

          return res.status(500).json({
            message: err.sqlMessage || err.message
          });
        }

        res.json({
          success: true,
          message: "User Registered"
        });
      }
    );

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });
  }
};
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {

      if (result.length === 0) {
        return res.status(400).json({
          message: "User Not Found"
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(
        password,
        user.password
      );

      if (!match) {
        return res.status(400).json({
          message: "Wrong Password"
        });
      }
const token = jwt.sign(
  { id: user.id, role: user.role },
  process.env.JWT_SECRET,
  
  {
    expiresIn: "7d"
  }
);


      res.json({
        success: true,
        token,
        user
      });
    }
  );
};
