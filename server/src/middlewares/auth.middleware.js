const jwt=require('jsonwebtoken');

function authenticateUser(req,res,next){
    const token = req.cookies.token;
      if (!token) {
        return res.status(401).json({ message: "Please login to create paste" });
      }
      let userId;
      try {
        userId = jwt.verify(token, process.env.JWT_SECRET).id;
      } catch (err) {
        return res.status(401).json({ message: "Unauthorized token" });
      }

      req.userId=userId;
      next();
}

module.exports={authenticateUser};