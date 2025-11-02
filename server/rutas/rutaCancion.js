import controladorCancion from "../controladores/controladorCancion.js";
import { Router } from "express";


const rutaCancion =Router();

rutaCancion.get("/", controladorCancion.getAll)

rutaCancion.post("/", controladorCancion.createOne)

rutaCancion.get("/:id", controladorCancion.getOne)

rutaCancion.delete("/:id", controladorCancion.deleteOne)

rutaCancion.put("/:id", controladorCancion.updateOne)


export default rutaCancion;