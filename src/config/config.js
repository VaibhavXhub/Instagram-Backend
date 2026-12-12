import { config } from "dotenv";

config();

if(!process.env.MONGO_URI)
{
    throw new ERROR ("Mongo URI is not defined inside the environemnt variables ")
}

if(!process.env.JWT_SECRET)
{
    throw new ERROR ("JWT Secret is not defined inside the environment variables")
}

const _config= {
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET:process.env.JWT_SECRET
}

export default Object.freeze(_config)