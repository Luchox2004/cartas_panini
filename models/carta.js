import { DataTypes } from "sequelize";
import sequelize from "../database.js";
import Tipo from "./tipo.js";
import Ciudad from "./ciudad.js";

const Carta = sequelize.define("Carta", {
  nombre: { type: DataTypes.STRING, allowNull: false },
  nivel_poder: { type: DataTypes.INTEGER, allowNull: false },
  imagen: { type: DataTypes.STRING },
});

Carta.belongsTo(Tipo, { foreignKey: "tipo_id" });
Carta.belongsTo(Ciudad, { foreignKey: "ciudad_id" });

export default Carta;
