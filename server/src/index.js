import "dotenv/config";
import express from "express";
import cookieParser from 'cookie-parser'
import cors from 'cors'


import { connectDb } from "./config/connection.js";
import authRouter from "./routes/auth.routes.js";
import interviewRouter from './routes/interview.Routes.js'

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(cookieParser({limit:"16kb"}))
app.use(cors({
    origin:['http://localhost:5173',"http://localhost:5174"],
    credentials:true
}))


app.use("/api/auth", authRouter);
app.use("/api/interview",interviewRouter)


connectDb()
  .then(() => {
    console.log(`Connected to database successfully`);

    app.listen(PORT, (err) => {
      console.log(`Server is running on http://localhost:${PORT}`);
      if(err){
        console.log(`Error while starting the server ${err.message}`)
      }
    });
  })
  .catch((err) => {
    console.log(`Error in connectDb function ${err}`);
  });
