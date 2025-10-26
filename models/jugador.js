import { DataTypes } from "sequelize";
import sequelize from "../database.js";
import Equipo from "./equipo.js";

const Jugador = sequelize.define("Jugador", {
  nombre: { type: DataTypes.STRING, allowNull: false },
  edad: { type: DataTypes.INTEGER },
  url_imagen: { type: DataTypes.STRING },
  dribling: { type: DataTypes.INTEGER },
  velocidad: { type: DataTypes.INTEGER },
  regate: { type: DataTypes.INTEGER },
  tiro: { type: DataTypes.INTEGER },
});

Jugador.belongsTo(Equipo, { foreignKey: "equipo_id" });
Equipo.hasMany(Jugador, { foreignKey: "equipo_id" });

export default Jugador;
