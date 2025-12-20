import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import cookieParser from "cookie-parser";

const app = express();

// Middlewares
// app.use(cors({
//   origin: "http://localhost:3000", 
//   credentials: true
// }));
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());

// Rutas base
app.use("/api", routes);

export default app;