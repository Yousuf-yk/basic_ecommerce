import db from "../config/db.js";

export async function getAllProducts(){
    const result = await db.query(
        "SELECT * FROM products"
    );
    return result.rows;
}

export async function getproductbyid(id){
    const result = await db.query(
        "SELECT * FROM products WHERE id = $1",
        [id]
    )
    return result.rows[0];
}