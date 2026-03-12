const express=require("express");
const router=express.Router();

const Order=require("../models/Order");

router.post("/order",async(req,res)=>{

const {item,quantity,price}=req.body;

const order=new Order({
item,
quantity,
price
});

await order.save();

res.json({message:"Order placed"});

});


router.get("/orders",async(req,res)=>{

const orders=await Order.find();

res.json(orders);

});


router.get("/sales",async(req,res)=>{

const orders=await Order.find();

let total=0;

orders.forEach(o=>{
total+=o.price*o.quantity;
});

res.json({totalSales:total});

});

module.exports=router;