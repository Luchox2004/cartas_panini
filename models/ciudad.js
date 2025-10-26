import { DataTypes } from "sequelize";
import sequelize from "../database.js";

const Ciudad = sequelize.define("Ciudad", {
  nombre: { type: DataTypes.STRING, allowNull: false }
});

export default Ciudad;
