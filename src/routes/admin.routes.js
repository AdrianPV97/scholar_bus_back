import express from "express";
import { protegerRuta } from "../middlewares/auth.middleware.js"
import { getDashboardInfo } from "../controllers/admin.controllers.js";


const router = express.Router();

router.get("/dashboard-info", protegerRuta, getDashboardInfo);
router.get("/tipos-producto", protegerRuta, )

export default router;