// models/index.js
import Sequelize from "sequelize";
import sequelize from "../config/db.js";
import UserModel from "./User.js";

const db = {};

db.User = UserModel(sequelize, Sequelize.DataTypes);

export default db;