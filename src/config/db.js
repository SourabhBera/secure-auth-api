import { Sequelize } from "sequelize";

const sequelize = new Sequelize("express_authentication", "postgres", "postgres", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully.\n");
  } catch (error) {
    console.log("Unable to connect to DB:", error.message);
    process.exit(1);
  }
};

// ✅ export BOTH
export default sequelize;
export { connectDB };