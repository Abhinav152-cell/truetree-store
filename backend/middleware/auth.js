const jwt = require("jsonwebtoken");

module.exports = (req,res,next)=>{

  const authHeader =
    req.headers.authorization;

  if(!authHeader){

    return res.status(401).json({
      message:"No token provided"
    });

  }

  try{
console.log("AUTH HEADER:", req.headers.authorization);
    const token =
      authHeader.replace("Bearer ","");
console.log("TOKKEN: ", token);
    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET ||
        "truetree_secret"
      );

    req.user = decoded;

    next();

  }catch(err){
    console.log("JWT ERROR:", err);
    return res.status(401).json({
      message:"Invalid Token"
    });

  }

};