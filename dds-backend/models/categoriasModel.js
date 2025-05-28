import { DataTypes } from "sequelize";
import sequelize from "./configSequelize.js";

const categorias = sequelize.define("categorias",{
    idCategoria:{
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement:true
    },
    Nombre:{
        type:DataTypes.STRING,
        allowNull:false
    }
});

export default categorias