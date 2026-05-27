import { getAllProducts, getproductbyid } from "../models/productModel.js";

export async function showProducts(req, res) {
    try {
        const products = await getAllProducts();
        res.render("pages/index", { products });
    } catch (error) {
        console.error(error);
        res.send("error aagaya");
    }

}

export async function showClickedProduct(req, res){
   try {
        const id = req.params.id;
        const product = await getproductbyid(id);
        res.render("pages/product", { product })
    } catch (error) {
        console.error(error);
        res.send("error from product clicked");
    } 
}
