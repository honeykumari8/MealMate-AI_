require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

const menu = [
  {id:1,name:"Paneer Tikka Wrap",category:"Vegetarian",price:189,vegetarian:true,spicy:true},
  {id:2,name:"Veg Burger",category:"Vegetarian",price:149,vegetarian:true,spicy:false},
  {id:3,name:"Chicken Rice Bowl",category:"Non-Veg",price:229,vegetarian:false,spicy:true},
  {id:4,name:"Chicken Biryani",category:"Non-Veg",price:249,vegetarian:false,spicy:true},
  {id:5,name:"Chocolate Cake",category:"Sweets",price:120,vegetarian:true,spicy:false},
  {id:6,name:"Gulab Jamun",category:"Sweets",price:80,vegetarian:true,spicy:false},
  {id:7,name:"Cold Coffee",category:"Cold Drinks",price:99,vegetarian:true,spicy:false},
  {id:8,name:"Mango Shake",category:"Cold Drinks",price:110,vegetarian:true,spicy:false},
  {id:9,name:"Masala Fries",category:"Snacks",price:99,vegetarian:true,spicy:true},
  {id:10,name:"Veg Pizza",category:"Fast Food",price:199,vegetarian:true,spicy:false}
];

app.get("/api/health", (req,res) =>
  res.json({status:"ok",app:"MealMate AI"})
);

app.get("/api/menu", (req,res) => res.json(menu));

app.post("/api/recommend", (req,res) => {
  const budget = Number(req.body.budget || 10000);
  const category = req.body.category || "All";
  const spicy = Boolean(req.body.spicyOnly);

  const results = menu.filter(item =>
    item.price <= budget &&
    (category === "All" || item.category === category) &&
    (!spicy || item.spicy)
  );

  res.json({recommendations:results});
});

const port = process.env.PORT || 3000;
app.listen(port, () =>
  console.log(`MealMate AI running on ${port}`)
);