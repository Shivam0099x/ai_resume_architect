import mongoose from "mongoose";

export const connectDb = async ()=>{
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
       if(conn){
        console.log(`Db connected successfully with the host ${conn.connection.host}`)
       }else{
        console.log(`Error while coonnectinnggg to database `)
       }
    } catch (error) {
        console.log(`Error while connecting to db `)
        process.exit(1)
    }
}