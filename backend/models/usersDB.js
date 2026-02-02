import { pool } from "../config/db.js";

export const getUsers = async (req, res) => {
    try{
        let[row,columns] = await pool.query('SELECT * FROM users');
        return row;
    } catch (error)
    {
        return 'err'
        
    }
}