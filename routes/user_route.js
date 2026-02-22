const express =  require('express')
const router = express.Router()
const User = require("../models/user")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

router.post('/register',async(req,res)=>
{
    const {password,name,email}=req.body
   
    hashed_password= await bcrypt.hash(password,10)
     const user = await User.create({name,email,password:hashed_password})
    if (user)
        res.json(user)

    res.json("user created sucessfully ")
})
router.post('/login',async(req,res)=>
{
const {email,password} = req.body
const user_email= await User.findOne({'email':email})
console.log("user emails is ",user_email)
if (user_email)
{
 const  isequal= bcrypt.compare(password,user_email.password)
 console.log("password is",password,user_email.password)
 if(isequal)
 {
      const token = jwt.sign(
      { id: user_email._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token });
 }
  
else{
res.json("user not found ")
}
}

  
})
module.exports = router