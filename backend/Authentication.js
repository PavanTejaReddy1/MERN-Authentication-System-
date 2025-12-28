const express = require('express');
const cors = require("cors");
const mongoose = require("mongoose");
const { use } = require('react');

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());

app.listen(PORT, ()=>console.log(`Server running at ${PORT}`));

const connectionLink = "mongodb://127.0.0.1:27017/instagram";

mongoose.connect(connectionLink)
.then(()=>console.log("DB Connected"))
.catch((err)=>console.log(err));

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true,
        unique: true
    },
    phoneNumber : {
        type : Number,
        required : true,
        unique: true
    },
    password : {
        type : String,
        required : true
    }
},{timestamps : true});

const User = mongoose.model("user", userSchema);

app.use((req, res, next) => {

    res.succuss = (status, message, data = null) => {
        res.status(status).json({
            succuss: true,
            message: message,
            data,
        });
    };
    
    res.err = (status, message) => {
        res.status(status).json({
            succuss: false,
            message: message,
        });
    };

    next();
},);

app.post("/createUser", async (req, res, next)=>{
    try {
        const user = req.body;
        const userData = await User.create(user);

        res.succuss(201, "Account created! You can now log in.", userData);
    } catch(err) {
        if(err.keyPattern.email) {
            err.status = 409;
            err.message = "eamil already exists";

            return next(err);
        }

        if(err.keyPattern.phoneNumber) {
            err.status = 409;
            err.message = "phone number already exists";

            return next(err);       
        }

        next(err);
    }
})

app.post("/userLogin", async (req, res, next)=>{
    try {
        const {email, password} = req.body;
        console.log(email, password)

        const user = await User.findOne({email});
        console.log(user);

        if(!user) {
            return res.err(400, "user not found")
        }
           
        if(user.password !== password) {
            return res.err(400, "Inavlaid password");
        }

        res.succuss(200, "Login successful", user)
    } catch(err) {
        next(err);
    }
})

app.use((err, req, res, next) => {
    res.err(err.status || 500, err.message || "internal server error")
});
