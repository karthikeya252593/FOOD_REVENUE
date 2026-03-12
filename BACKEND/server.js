const express=require("express");
const cors=require("cors");

const connectDB=require("./config/db");

const authRoutes=require("./routes/authRoutes");
const orderRoutes=require("./routes/orderRoutes");

const app=express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/auth",authRoutes);
app.use("/api",orderRoutes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});