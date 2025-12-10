import pool from "../config/db.js";
import bcrypt from "bcryptjs";


export const getDashboardInfo = async (req, res) => {
    const user = req.usuario.id;
    res.json({
    message:"Acceso permitido", 
    usuario: req.usuario
    })
}

export const getTiposProducto = async(req, res) =>{
    
}