import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import { generarToken } from "../utils/jwt.js";

export const registrarUsuario = async (req, res) => {
  try {
    const { email, nombre, apellidoP, apellidoM, password, rol } = req.body;

    if (!email || !nombre || !apellidoP || !apellidoM || !password || !rol)
      return res.status(400).json({ message: "Faltan datos obligatorios" });

    const [existe] = await pool.query("SELECT usuario_id FROM usuarios WHERE email = ?", [email]);
    if (existe.length > 0)
      return res.status(400).json({ message: "El correo ya está registrado" });

    const hash = await bcrypt.hash(password, 10);
    // const newRol = "artista"
    
    await pool.query(
      "CALL registrar_usuario(?, ?, ?, ?, ?, ?)",
      [email, nombre, apellidoP, apellidoM, hash, rol]
    );

    res.status(201).json({ message: "Usuario registrado correctamente ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar usuario" });
  }
};

export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    if (rows.length === 0)
      return res.status(400).json({ message: "Usuario no encontrado" });

    const usuario = rows[0];
    
    const passwordValido = await bcrypt.compare(password, usuario.password);

    
    if (!passwordValido)
      return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = generarToken({
      id: usuario.usuario_id,
      rol: usuario.rol,
      nombre: usuario.nombre
    });

    
    
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // cambia a true en producción con HTTPS
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 días
    });

    res.json({
      message: "Inicio de sesión exitoso",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        rol: usuario.rol,
        correo: usuario.correo
      }
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Error en el inicio de sesión" });
  }
};

export const logoutUsuario = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Sesión cerrada correctamente 👋" });
};
