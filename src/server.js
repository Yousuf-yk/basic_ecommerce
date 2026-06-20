import express from "express";
import ejs from "ejs";

import dotenv from "dotenv";
dotenv.config();
// console.log(dotenv.config());

import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }));

app.use("/products", productRoutes);
app.use("/cart", cartRoutes)

app.get("/", (req, res)=>{
    res.redirect("/products");
});
app.get("/products/cart", (req,res)=>{
    res.redirect("/cart");
});

// console.log(process.env.DB_USER);
// console.log(process.env.DB_PASSWORD);

app.listen(port,()=>{
    console.log(`server running on http://${port}`);
});