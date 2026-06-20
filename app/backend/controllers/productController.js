const db = require("../db");

exports.getProducts = (req, res) => {
  db.query(
    "SELECT * FROM products",
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

exports.addProduct = (req,res)=>{

  const {
    name,
    price,
    image,
    category,
    description,
    about
  } = req.body;

  db.query(

    `INSERT INTO products
    (
      name,
      price,
      image,
      category,
      description,
      about
    )
    VALUES (?,?,?,?,?,?)`,

    [
      name,
      price,
      image,
      category,
      description,
      about
    ],

    (err,result)=>{

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        success:true
      });

    }

  );

};
exports.updateProduct =
(req,res)=>{

 const id = req.params.id;

 const {
   name,
   price,
   image,
   category,
   description,
   about
 } = req.body;

 db.query(

  `UPDATE products
   SET
   name=?,
   price=?,
   image=?,
   category=?,
   description=?,
   about=?
   WHERE id=?`,

  [
    name,
    price,
    image,
    category,
    description,
    about,
    id
  ],

  (err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      success:true
    });

  }

 );

};
exports.deleteProduct =
(req,res)=>{

 const id = req.params.id;

 db.query(

  "DELETE FROM products WHERE id=?",

  [id],

  (err,result)=>{

    if(err){
      return res.status(500).json(err);
    }

    res.json({
      success:true
    });

  }

 );

};