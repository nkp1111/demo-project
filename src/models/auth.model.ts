import { Sequelize, DataTypes } from "sequelize";
import { db } from "../config/db.config.js";
import type { TAuth } from "../services/auth/auth.interface.js";

const Auth = db.define(
  "auth",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin", "user"),
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

export default Auth;
