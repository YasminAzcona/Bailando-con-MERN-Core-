import controladorPlaylist from "../controladores/controladorPlaylist.js";
import { Router } from "express";


const rutaPlaylist =Router();

rutaPlaylist.get("/", controladorPlaylist.getAll)

rutaPlaylist.post("/", controladorPlaylist.createOne)

rutaPlaylist.get("/:id", controladorPlaylist.getOne)

rutaPlaylist.delete("/:id", controladorPlaylist.deleteOne)

export default rutaPlaylist;