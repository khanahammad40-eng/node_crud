require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const app =express();
app.use(express.json())
const post_routes = require("./routes/post_route")
const user_route = require("./routes/user_route")
app.use("/app",post_routes)
app.use("/user",user_route)
mongoose.connect(process.env.MONGO_URI)
.then(()=>
    {
     console.log("connected");
    app.listen(process.env.PORT,()=>console.log("app is listening"))   
        
    }
)
.catch((err)=>console.log(err))

 
// PORT=5000
// JWT_SECRET=12345678
// MONGO_URI=mongodb+srv://nadendlaahammad_db_user:44104410@cluster0.jkcqbjr.mongodb.net/testdb?retryWrites=true&w=majority&appName=Cluster0