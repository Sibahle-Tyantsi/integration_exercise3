import { pool } from '../config/db.js'

export const getProds = async (req, res) => {
        try{
            let[row,columns] = await pool.query('SELECT * FROM products');
             return row;
        }catch(error){
            return 'err'

        }
}

export const deleteProds = async(code) => {
    try{
         await pool.query("DELETE FROM products WHERE code = ?",[code])
      
    }catch(error){
        return 'err'
    }
}


export const postProds = async (req, res) => {
    let [row] = await pool.query(
        "INSERT INTO products(code, name, price, quantity) VALUES('maca1', 'macaroni', '15.00', '10')"
    )

    res.json({ message: 'Product added' })
}

export const patchProds =  async(req, res) => {
    try{

        let[row] = await pool.query("UPDATE products SET quantity = '12' WHERE (code = 'baro1')")
    }catch(error){
     return 'err'
    }
}