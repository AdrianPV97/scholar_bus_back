import express from "express";
import authRoutes from "./auth.routes.js";
import adminRoutes from "./admin.routes.js"

import { protegerRuta } from "../middlewares/auth.middleware.js"


const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Servidor funcionando correctamente ✅" });
});

router.use("/admin", adminRoutes);

// router.get("/perfil", protegerRuta, (req, res) =>{
//   res.json({
//     message:"Acceso permitido", 
//     usuario: req.usuario
//   })
// });

router.use("/auth", authRoutes);

export default router;
