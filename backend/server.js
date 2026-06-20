const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const User = require("./models/User");
const Restaurant = require("./models/Restaurant");
const Food = require("./models/Food");
const Order = require("./models/Order");
const Cart = require("./models/Cart");


const app = express();

app.use(cors());
app.use(express.json());


// Database

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));



// REGISTER

app.post("/register",async(req,res)=>{

const {name,email,password}=req.body;

const exist=await User.findOne({email});

if(exist)
return res.json({message:"User exists"});


const hash=await bcrypt.hash(password,10);


const user=await User.create({
name,
email,
password:hash
});


res.json(user);

});




// LOGIN

app.post("/login",async(req,res)=>{

const {email,password}=req.body;


const user=await User.findOne({email});


if(!user)
return res.json({message:"Invalid user"});


const match=await bcrypt.compare(password,user.password);


if(!match)
return res.json({message:"Wrong password"});


const token=jwt.sign(
{id:user._id},
process.env.JWT_SECRET
);


res.json({
token,
user
});


});




// GET RESTAURANTS
// GET RESTAURANTS + SEARCH

app.get("/restaurants", async (req, res) => {

  const search = req.query.search;

  let query = {};

  if (search) {
    query.name = {
      $regex: search,
      $options: "i"
    };
  }

  const data = await Restaurant.find(query);

  res.json(data);

});

// ADD RESTAURANT

app.post("/restaurants", async (req, res) => {

  const data = await Restaurant.create(req.body);

  res.json(data);

});




// GET FOOD

app.get("/foods/:id",async(req,res)=>{

const food=await Food.find({
restaurant:req.params.id
});

res.json(food);

});




// ADD FOOD

app.post("/foods",async(req,res)=>{

const food=await Food.create(req.body);

res.json(food);

});


app.post("/cart", async (req, res) => {

  const cart = await Cart.create(req.body);

  res.json(cart);

});


app.get("/cart/:user", async (req, res) => {

  const cart = await Cart.find({
    user: req.params.user
  });

  res.json(cart);

});


// PLACE ORDER

app.post("/orders",async(req,res)=>{

const order=await Order.create(req.body);

res.json(order);

});



// USER ORDERS

app.get("/orders/:userId",async(req,res)=>{

const orders=await Order.find({
user:req.params.userId
});


res.json(orders);

});




app.listen(5000,()=>{
console.log("Server running 5000");
});