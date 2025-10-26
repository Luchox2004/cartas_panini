import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Tipo = sequelize.define("Tipo", {
  nombre: { type: DataTypes.STRING, allowNull: false }
});

export default Tipo;
