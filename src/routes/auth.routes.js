import express from "express";
import {
  registrarUsuario,
  loginUsuario,
  logoutUsuario
} from "../controllers/auth.controllers.js";

const router = express.Router();

router.post("/register", registrarUsuario);
router.post("/login", loginUsuario);
router.post("/logout", logoutUsuario);

export default router;
