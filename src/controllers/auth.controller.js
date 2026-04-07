import db from "../models/index.js";
import bcrypt from "bcrypt";
import { Op } from "sequelize";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function register(req, res) {
    const {name, username, email, password} = req.body;
    const isAlreadyRegistered = await db.User.findOne({
      where: {
        [Op.or]: [
          { email: email },
          { username: username },
        ],
      },
    });

    if(isAlreadyRegistered){
        res.status(400).json({message:"User Already Exists"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await db.User.create({name, username, email, password:hashedPassword});
    const token = jwt.sign({
        id:user.id
    }, process.env.JWT_SECRET,{
        expiresIn: "1d"
    })

    res.status(201).json({
        message:"User registered successfully",
        user:{
            username: user.username,
            email: user.email
        },
        token})
}

