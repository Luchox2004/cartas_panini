import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Equipo = sequelize.define("Equipo", {
  pais: { type: DataTypes.STRING, allowNull: false },
  confederacion: { type: DataTypes.STRING },
  campeonatos: { type: DataTypes.INTEGER, defaultValue: 0 },
  escudo: { type: DataTypes.STRING },
});

export default Equipo;
