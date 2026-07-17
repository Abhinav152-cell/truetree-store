
const pool = require("./db");
process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION:", err);
});

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION:", err);
});
require("dotenv").config();
console.log("A");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY);
const express = require("express");
console.log("B");
const cors = require("cors");
console.log("C");
const Razorpay = require("razorpay");
console.log("D");
const productRoutes = require("./routes/productRoutes");
console.log("E");
const authRoutes = require("./routes/authRoutes");
console.log("F");
const orderRoutes = require("./routes/orderRoutes");
console.log("G");
const app = express();

/* ================= MIDDLEWARE ================= */



app.use(cors({
  origin: [
    "https://truetreeherbal.com",
    "https://www.truetreeherbal.com"
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());
app.use("/api/orders", orderRoutes);
/* ================= RAZORPAY ================= */

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {
  res.send("TrueTree Backend Running");
});

/* ================= PRODUCT ROUTES ================= */

app.use("/api/products", productRoutes);

/* ================= AUTH ROUTES ================= */

app.use("/api/auth", authRoutes);

/* ================= CREATE ORDER ================= */

app.post("/create-order", async (req, res) => {
  
  try {
    
    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: "receipt_order",
    };

    const order = await razorpay.orders.create(options);

    res.json(order);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Order creation failed",
      error: error.message,
    });
  }
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
