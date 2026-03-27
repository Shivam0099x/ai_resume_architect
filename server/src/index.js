import 'dotenv/config'
import express from 'express' 
import cookieParser from 'cookie-parser'
import cors from 'cors'


import { connectDb } from './lib/connection.js'
import authRouter from '../src/routes/auth.routes.js'
import aiRoutes from './routes/ai.routes.js'
import resumeRoutes from "./routes/resume.routes.js";


const app = express()
const PORT = process.env.PORT || 8080




app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true, limit:'16kb'}))
app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174"],
    credentials:true,
    methods:["GET","POST","PUT","DELETE","OPTION","HEAD"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))


app.use('/api/auth', authRouter)
app.use("/api/ai", aiRoutes);
app.use("/api/resume", resumeRoutes);



// added middleware for handling errors 
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal server error'
    });
});

connectDb()
.then(()=>{
  app.listen(PORT,(err)=>{
    if(err){
        console.log(`Error while starting the Server ${err.message}`)
    }
    console.log(`Server is running on http://localhost:${PORT}`)
})
})
.catch((err)=>{
    console.log(`Error while connecting to Db ${err.message}`)
})

