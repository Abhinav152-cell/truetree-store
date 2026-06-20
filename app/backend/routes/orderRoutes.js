const express = require("express");
const router = express.Router();

const admin =
require("../middleware/admin");

const auth =
require("../middleware/auth");

const {
  placeOrder,
  getOrders,
  getAllOrders,
  markPaymentSuccess,
  updateOrderStatus
} = require("../controllers/orderController");

router.post(
  "/place",
  auth,
  placeOrder
);

router.get(
  "/my-orders",
  auth,
  getOrders
);

router.get(
  "/all", auth, admin,
  getAllOrders
);

router.put(
  "/update-status/:id",
  auth,
  admin,
  updateOrderStatus
);

router.post(
  "/payment-success",
  markPaymentSuccess
);

module.exports = router;