import { Sequelize } from "sequelize";

export const db = new Sequelize(
  "postgres://postgres:password@localhost:5432/sequelize"
);

const connectDatabase = async () => {
  try {
    db.authenticate();
    console.log("Database connected");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export default connectDatabase;
