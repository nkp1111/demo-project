import { Sequelize, DataTypes, Model } from "sequelize";
import { db } from "../config/db.config.js";
import type { TCategory } from "../services/category/category.interaface.js";

const Category = db.define<Model<TCategory>>(
  "category",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

export default Category;
