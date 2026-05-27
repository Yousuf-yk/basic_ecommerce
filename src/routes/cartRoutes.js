import express from "express"
import { addToCart, showCart, removeCartItem } from "../controller/cartController.js"
const router = express.Router();

// item gets post
router.post("/add/:id", addToCart);
router.post("/remove/:id", removeCartItem);

router.get("/", showCart);




export default router;