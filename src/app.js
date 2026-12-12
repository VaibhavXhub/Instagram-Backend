import cookieParser from 'cookie-parser';
import express from 'express';
import morgan from 'morgan';
import indexRouter from "./routes/index.routes.js"

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(express.static("public")) // for accessign the images inside the public uplaods folder by the url localhost:3000/uploads/filename



app.use("/api",indexRouter)




export default app;