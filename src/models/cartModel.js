import db from "../config/db.js"

export async function addProductTocart(productId){
    const existingProduct = await db.query(
    "SELECT * FROM cart WHERE PRODUCT_ID = $1",
    [productId]
    );
    if (existingProduct.rows.length > 0){
      await db.query(
        `UPDATE cart
        SET quantity = quantity + 1
        WHERE product_id = $1`,
        [productId]
      );
    }else{
      await db.query(`
        INSERT INTO cart (product_id, quantity)
        values($1, 1)`,
        [productId]
      );
    }
}

export async function getCartItems(){
  const result = await db.query(
    `SELECT cart.id,
    cart.product_id,
    products.name,
    products.image,
    products.price,
    cart.quantity,
    (products.price * cart.quantity) AS total
    FROM cart
    JOIN products
    ON cart.product_id = products.id`   
  );
  return result.rows;
}


export async function removeCartItemModel(cartId){
    const result = await db.query(
        "SELECT quantity FROM cart WHERE id = $1",
        [cartId]
    );
    const quantity = result.rows[0] .quantity;
    if (quantity > 1){
        await db.query(
            `UPDATE cart
            SET quantity = quantity - 1
            WHERE id = $1
            `,
            [cartId]
        );
    }else{
        await db.query(
            `DELETE FROM cart WHERE id = $1`,
            [cartId]
        );
    }
}