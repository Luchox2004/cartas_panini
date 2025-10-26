import express from "express";
import cors from "cors";
import sequelize from "./database.js";
import dotenv from "dotenv";

import "./models/tipo.js";
import "./models/ciudad.js";
import "./models/carta.js";
import "./models/equipo.js";
import "./models/jugador.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Conexión a la base de datos
sequelize.sync({ alter: true })
  .then(() => console.log("✅ Base de datos sincronizada"))
  .catch((err) => console.error("❌ Error DB:", err));

// Rutas de ejemplo
app.get("/", (req, res) => {
  res.send("API funcionando correctamente 🟢");
});

// Escuchar servidor
app.listen(process.env.PORT, () =>
  console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`)
);
