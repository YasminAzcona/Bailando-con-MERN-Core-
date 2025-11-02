import cancion from "../modelos/modeloCancion.js"


const controladorCancion={
    getAll : async (req, res)=>{
        try{
            const canciones = await cancion.find();
           return res.status(200).json(canciones)}
        catch (e){
        return res.status(400).json(e)
        }
    },
    createOne : async (req, res)=>{
        const {titulo, artista, anioLanzamiento, genero} = req.body;
        const nuevoArray = {titulo, artista, anioLanzamiento, genero};
        try{
            const nuevaCancion = await cancion.create(nuevoArray)
            res.status(201).json(nuevaCancion)
        }
        catch(e){
            return res.status(400).json(e)
        }
    },
    getOne: async(req, res) => {
        const id= req.params.id;
        try{
            const unaCancion = await cancion.findById(id)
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
            const borrarCancion= await cancion.findByIdAndDelete(id)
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
            const actualizarCancion= await cancion.findByIdAndUpdate(id, datosPorActualizar, {nwe: true, runValidators:true})
            if(!actualizarCancion){
                return res.status(400).json({message: "Este id no existe"})
            }
        }
        catch(e){
            res.status(400).json({e})
        }
    }
}


export default controladorCancion;