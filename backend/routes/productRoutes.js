const upload =
require("../middleware/upload");
const express = require("express");

const router = express.Router();

const {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct
} = require(
  "../controllers/productController"
);

const auth =
require("../middleware/auth");

const admin =
require("../middleware/admin");

router.get(
  "/",
  getProducts
);

router.post(
  "/add",
  auth,
  admin,
  addProduct
);

router.put(
  "/update/:id",
  auth,
  admin,
  updateProduct
);

router.delete(
  "/delete/:id",
  auth,
  admin,
  deleteProduct
);
router.post(
  "/upload",
  upload.single("image"),
  (req, res) => {

    console.log("FILE RECEIVED:");
    console.log(req.file);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded"
      });
    }

    res.json({
      success: true,
      imageUrl: req.file.path
    });

  }
);
router.get("/test", (req, res) => {
  res.send("Upload Route Working");
});
module.exports = router;
