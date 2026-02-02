import {getProds} from '../models/prodsDB.js'
import { deleteProds } from '../models/prodsDB.js'
import { postProds } from '../models/prodsDB.js'
import { patchProds } from '../models/prodsDB.js'

export const getProdsCon = async (req, res) => {
    res.json({
        products: await getProds() 
    })
}

export const deleteProdsCon = async(req, res) => {
        res.json({
            products: await deleteProds(req.params.code)
        })
    
}

export const postProdsCon = async (req, res) => {
    res.json({
        products: await postProds()
    })
}

export const patchProdsCon = async(req, res) => {
    res.json({
        products: await patchProds()
    })
}