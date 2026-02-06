const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");



const usermodle = sequelize.define('auth', {
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },

    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
},
    {
        freezeTableName: true
    }
)

module.exports = { usermodle }