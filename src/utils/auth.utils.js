import jwt from "jsonwebtoken";
import config from "../config/config.js";

export const generateToken = ({ id, username }) => {
  return jwt.sign({ id: id, username: username }, config.JWT_SECRET, {
    expiresIn: "1d",
  });
};

export const verifyToken = (token)=>{
    return jwt.verify(token,config.JWT_SECRET)
}
