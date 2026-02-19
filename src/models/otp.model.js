const { DataTypes } = require("sequelize");
const { sequelize } = require("../config");

const Otp = sequelize.define(
    "Otp",
    {
        userId : {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        code: {
            type: DataTypes.STRING,
            allowNull: false
        },
        expiresAt: {
            type: DataTypes.DATE,
            allowNull: false
        }
    },{
        tableName: "otps",
    }
)

module.exports = Otp;