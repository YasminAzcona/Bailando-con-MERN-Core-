import Playlist from "../modelos/modeloPlaylist.js";
import {Cancion} from "./../modelos/modeloCancion.js";

const controladorPlaylist={
    getAll : async (req, res)=>{
        try{
            const playlists = await Playlist.find();
           return res.status(201).json(playlists)}
        catch (e){
        return res.status(400).json(e)
        }
    },
    createOne : async (req, res)=>{
        const {nombre, canciones} = req.body;
        
        try{
            const cancionesEncontradas = await Cancion.find({_id: {$in : canciones}})
                if (cancionesEncontradas.length !== canciones.length){
                    return res.status(400).json({message: "Una o más canciones no existen"})
                }
            
            const nuevoArray = {nombre: nombre, canciones: cancionesEncontradas};
            
            const guardarPlaylist = await Playlist.create(nuevoArray)
                res.status(201).json(guardarPlaylist)       
        }
        
        catch(e){
            const message= {}
                if (e.name ==="ValidationError"){
                    Object.keys(e.errors).forEach(key => {
                        message[key]= e.errors[key].message
                    });
                }
            return res.status(400).json({errors : {...message}})
        }
    },
    getOne: async(req, res) => {
        const id= req.params.id;
        try{
            const unaPlaylist = await Playlist.findById(id)
            if(!unaPlaylist){
                return res.status(404).json({message: "La id indicada no existe"})
            }
            res.status(201).json(unaPlaylist)
        } catch(e) {
            return res.status(400).json(e)
        }
    },
    deleteOne: async (req,res)=>{
        const id= req.params.id;
        try{
            const borrarPlaylist= await Playlist.findByIdAndDelete(id)
            if(!borrarPlaylist){
                return res.status(404).json({message: "No se encontro "})
            }
            res.status(201).json({message: "La canción fue borrada con éxito"})
        }catch(e){
            res.status(400).json(e)
        }
    }
}

export default controladorPlaylist;