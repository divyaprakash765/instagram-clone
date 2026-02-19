const { DataTypes } = require("sequelize");
const { sequelize } = require("../config");

const User = sequelize.define(
  "User",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [8, 100],
      },
    },
    tokenVersion: {
  type: DataTypes.INTEGER,
  defaultValue: 0
},
  },
  {
    tableName: "users",
  },
);
module.exports = User;
