import express from "express";
import { showProducts, showClickedProduct } from "../controller/productController.js";
const router = express.Router();

// homePage and products
router.get("/", showProducts);
// product page when clicked
router.get("/product/:id", showClickedProduct);



export default router;