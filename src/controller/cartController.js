import { addProductTocart, getCartItems, removeCartItemModel } from "../models/cartModel.js"

export async function addToCart(req, res){
    try{
        const productId = req.params.id;
        await addProductTocart(productId);
        res.redirect("/cart");
    }catch ( error) {
        console.error(error);
        res.send("error from cartController");
    }
}

export async function showCart(req, res){
    try{
        const cartItems = await getCartItems();
        let grandTotal = 0;
            cartItems.forEach(item =>{
                grandTotal += Number(item.total);
        });
        res.render("pages/cart", { cartItems, grandTotal })
    }catch(error){
        console.error(error);
        res.send("error from add to cart");
    }
}

export async function removeCartItem(req, res){
    try{
        const cartId = req.params.id;
        await removeCartItemModel(cartId);
        res.redirect("/cart")
    }catch(error){
        console.error(error);
        res.send("error from removeCartItemModel")
    }
}


