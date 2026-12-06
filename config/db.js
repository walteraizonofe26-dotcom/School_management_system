import dns from "node:dns";
import mongoose from "mongoose";
import {env} from "./env.js";

export async function connectDB(){
    mongoose.set("strictQuery", true);

    mongoose.connection.on("connected", ()=> console.log("MongoDB connected to application successfully: secure school-database"))
    mongoose.connection.on("disconnected", ()=> console.warn("Disconnected from database: Attempting to reconnect"))
    mongoose.connection.on("error", (error)=> console.error("MongoDB error", error.message))

    const options = {
        autoIndex : !env.isProduction,
        maxPoolSize : 50, 
        serverSelectionTimeoutMS : 5000,
        socketTimeoutMs : 45000
    }

    try{
        if(!env.isProduction && env.isPublicDNS === "true"){
            dns.setServers(["8.8.8.8", "8.8.4.4"])
        }
        await mongoose.connect(env.mongouri, options)
    } catch(err){
        console.log("critical: Failed to connect to mongoDB", err.message)
        process.exit(1)
    }

}

