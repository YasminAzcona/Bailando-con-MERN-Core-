import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"


const ActualizarFormulario= ({listaDeCanciones, setListaDeCanciones})=>{

    const vacio= {titulo: "", artista: "", anioLanzamiento:0, genero:""}
    const navegar= useNavigate();
    const {id}= useParams();

    const index = listaDeCanciones?.findIndex((cancion) => cancion._id === id) ?? -1;


    const [data, setData]= useState({...vacio})
    const [errors, setErrors]= useState({})


    const actualizarEstado= (e)=>{
        setData({...data,[e.target.name] : e.target.value})
    }

    const actualizarCancion = (e)=>{

        e.preventDefault();

        const URL = `http://localhost:8080/api/canciones/${id}`

        axios.put(URL, data).then(
            response=> {
                const copiaListaDeCanciones= [...listaDeCanciones]
                copiaListaDeCanciones[index]= response.data;
                setListaDeCanciones(copiaListaDeCanciones)
                navegar(`/canciones/${id}`)
            }

        ).catch(e=>setErrors(e.response?.data?.errors || {}) )
    }



    useEffect(() => {
        const nuevoArray = listaDeCanciones.find((cancion)=> cancion._id==id)
            setData(nuevoArray ? {...nuevoArray} : {...vacio})
        },[listaDeCanciones,id])


    return(
        <>
        <h2 className="text-center">Agrega una nueva canción</h2>
        <div className="d-flex justify-content-center">
        <form className="row w-50" onSubmit={(e)=>actualizarCancion(e)}>
            <div className="mb-3">
                <label htmlFor="titulo">Título:</label>
                <input type="text" name="titulo" id="titulo" value={data.titulo} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors.titulo && <p style={{color : "red"}}>{errors.titulo}</p>}
            </div>

            <div className="mb-3">
                <label htmlFor="artista">Artista:</label>
                <input type="text" name="artista" id="artista" value={data.artista} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors.artista && <p style={{color : "red"}}>{errors.artista}</p>}

            </div>

            <div className="mb-3">
                <label htmlFor="anioLanzamiento">Lanzamiento:</label>
                <input type="text" name="anioLanzamiento" id="anioLanzamiento" value={data.anioLanzamiento} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors.anioLanzamiento && <p style={{color : "red"}}>{errors.anioLanzamiento}</p>}
            </div>

            <div className="mb-3">
                <label htmlFor="genero">Género:</label>
                <input type="text" name="genero" id="genero" value={data.genero} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                {errors.genero && <p style={{color : "red"}}>{errors.genero}</p>}
            </div>
            <button className="btn btn-success">Actualizar Canción</button>
        </form>
        </div>
        
        </>
    )
}


export default ActualizarFormulario