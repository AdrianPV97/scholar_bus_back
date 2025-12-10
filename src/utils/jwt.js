import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRET = process.env.JWT_SECRET || "secret-temporal";

export const generarToken = (payload) => {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" }); // 7 días
};

export const verificarToken = (token) => {
  try {
    const dec = jwt.verify(token, SECRET)
    return jwt.verify(token, SECRET);
  } catch (e){
    return null;
  }
};
