import { getUsers } from "../models/usersDB.js";

export const getUsersCon = async (req, res) => {
    res.json({
     users: await getUsers()
    }
  
    )
    
}