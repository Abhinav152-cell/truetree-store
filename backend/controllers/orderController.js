const db = require("../db");

/* ================= PLACE ORDER ================= */

exports.placeOrder = (req, res) => {

  const userId = req.user.id;

  const {
    amount,
    customer_name,
    customer_email,
    phone
  } = req.body;

  db.query(
    `INSERT INTO orders
    (
      user_id,
      customer_name,
      customer_email,
      phone,
      amount,
      status
    )
    VALUES (?,?,?,?,?,?)`,

    [
      userId,
      customer_name,
      customer_email,
      phone,
      amount,
      "Pending"
    ],

    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }
      res.status(201).json({ message: "Order placed", orderId: result.insertId });
    }
  );
};

/* ================= GET ORDERS ================= */
exports.getOrders = (req, res) => {

  const userId = req.user.id;

  db.query(
    "SELECT * FROM orders WHERE user_id=?",
    [userId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );
};
exports.updateOrderStatus = (req, res) => {
console.log("ORDER ID:", id);
console.log("STATUS:", tracking_status);
  const { id, tracking_status } = req.body;

  db.query(
    "UPDATE orders SET tracking_status=? WHERE id=?",
    [tracking_status, id],

    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
        "Status Updated"
      });

    }
  );

};
exports.getAllOrders = (req,res)=>{

  db.query(
    "SELECT * FROM orders ORDER BY id DESC",

    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};

exports.updateOrderStatus =
(req,res)=>{

 const id = req.params.id;

 const { tracking_status } =
 req.body;

 db.query(

  `UPDATE orders
   SET tracking_status=?
   WHERE id=?`,

  [
    tracking_status,
    id
  ],

  (err,result)=>{

    if(err){

      return res.status(500)
      .json(err);

    }

    res.json({
      success:true
    });

  }

 );

};
exports.markPaymentSuccess = (req, res) => {

  const {
    orderId,
    paymentId
  } = req.body;

  db.query(

    `
    UPDATE orders
    SET
      payment_id = ?,
      payment_status = 'PAID'
    WHERE id = ?
    `,

    [
      paymentId,
      orderId
    ],

    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true
      });

    }

  );

};