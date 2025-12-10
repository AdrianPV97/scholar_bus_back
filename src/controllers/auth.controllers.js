import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import { generarToken } from "../utils/jwt.js";

export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, correo, contrasena, rol, telefono, codigoInvitacion } = req.body;

    if (!nombre || !correo || !contrasena || !rol || !telefono || !codigoInvitacion)
      return res.status(400).json({ message: "Faltan datos obligatorios" });

    const [existe] = await pool.query("SELECT id FROM usuarios WHERE email = ?", [correo]);
    if (existe.length > 0)
      return res.status(400).json({ message: "El correo ya está registrado" });

    const hash = await bcrypt.hash(contrasena, 10);
    const newRol = "artista"
    console.log("Datos a insertar: ", nombre, correo, hash, newRol, telefono, codigoInvitacion)
    await pool.query(
      "CALL sp_crear_usuario(?, ?, ?, ?, ?, ?)",
      [nombre, correo, hash, newRol, telefono, codigoInvitacion]
    );

    res.status(201).json({ message: "Usuario registrado correctamente ✅" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar usuario" });
  }
};

export const loginUsuario = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [correo]);
    if (rows.length === 0)
      return res.status(400).json({ message: "Usuario no encontrado" });

    const usuario = rows[0];
    const passwordValido = await bcrypt.compare(contrasena, usuario.password_hash);

    if (!passwordValido)
      return res.status(400).json({ message: "Contraseña incorrecta" });

    const token = generarToken({
      id: usuario.id,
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
    console.error(error);
    res.status(500).json({ message: "Error en el inicio de sesión" });
  }
};

export const logoutUsuario = (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Sesión cerrada correctamente 👋" });
};
