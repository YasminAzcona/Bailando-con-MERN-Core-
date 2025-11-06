import express from "express";
import dotenv from "dotenv"
import connectDB from "./config/dataBase.js";
import rutaCancion from "./rutas/rutaCancion.js";
import rutaPlaylist from "./rutas/rutaPlaylist.js";
import cors from "cors"


dotenv.config();

const app= express();
const PUERTO= process.env.PUERTO2 || 8081;



app.use(express.json());
app.use (express.urlencoded({extended : true}));
app.use(cors())
 


connectDB();

app.use("/api/canciones", rutaCancion);
app.use("/api/playlist", rutaPlaylist);

app.listen( PUERTO, ()=>{
    console.log (`Server ON en el puerto ${PUERTO}`)
})



