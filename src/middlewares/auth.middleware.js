import { verificarToken } from "../utils/jwt.js";

export const protegerRuta = (req, res, next) => {
  const token = req.cookies.token;

  if (!token){
    return res.status(401).json({ message: "No autorizado: token no encontrado" });
  }

  const decoded = verificarToken(token);
  
  if (!decoded)
    return res.status(403).json({ message: "Token inválido o expirado" });

  req.usuario = decoded;
  next();
};