import {Cancion }from "../modelos/modeloCancion.js"


const controladorCancion={
    getAll : async (req, res)=>{
        try{
            const canciones = await Cancion.find();
           return res.status(200).json(canciones)}
        catch (e){
        return res.status(400).json(e)
        }
    },
    createOne : async (req, res)=>{
        const {titulo, artista, anioLanzamiento, genero} = req.body;
        const nuevoArray = {titulo, artista, anioLanzamiento, genero};
        try{
            const nuevaCancion = await Cancion.create(nuevoArray)
            res.status(201).json(nuevaCancion)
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
            const unaCancion = await Cancion.findById(id)
            if(!unaCancion){
                return res.status(404).json({message: "La id indicada no existe"})
            }
            res.status(201).json(unaCancion)
        } catch(e) {
            return res.status(400).json(e)
        }
    },
    deleteOne: async (req,res)=>{
        const id= req.params.id;
        try{
            const borrarCancion= await Cancion.findByIdAndDelete(id)
            if(!borrarCancion){
                return res.status(404).json({message: "No se encontro "})
            }
            res.status(201).json({message: "La canción fue borrada con éxito"})
        }catch(e){
            res.status(400).json(e)
        }
    },
    updateOne : async (req,res)=>{
        const id= req.params.id;
        const {titulo, artista, anioLanzamiento, genero} = req.body;
        const datosPorActualizar={};
        if(titulo){
            datosPorActualizar.titulo=titulo
        }
        if(artista){
            datosPorActualizar.artista=artista
        }
        if(anioLanzamiento){
            datosPorActualizar.anioLanzamiento=anioLanzamiento
        }
        if(genero){
            datosPorActualizar.genero=genero
        }

        try{
            const actualizarCancion= await Cancion.findByIdAndUpdate(id, datosPorActualizar, {new: true, runValidators:true})
            if(!actualizarCancion){
                return res.status(400).json({message: "Este id no existe"})
            }
            res.status(201).json(actualizarCancion)
        }

        catch(e){
            const message= {}
                if (e.name === "ValidationError") {
                    Object.keys(e.errors).forEach(key => {
                        message[key]= e.errors[key].message
                    });
                }
            res.status(400).json({errors : {...message}})
        }
    }
}


export default controladorCancion;