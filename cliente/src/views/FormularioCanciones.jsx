import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"


const FormularioCanciones=({listaDeCanciones, setListaDeCanciones})=>{
    const [data, setData]= useState({titulo: "", artista: "", anioLanzamiento:0, genero:""})
    const [errors, setErrors]= useState({})

    const navegar = useNavigate();

    const actualizarEstado= (e)=>{
        setData({...data,[e.target.name] : e.target.value})
    }

    const AgregarCancion= (e)=>{
        e.preventDefault();
        const URL = "http://localhost:8080/api/canciones"
        axios.post(URL, data).then(
            response=> {
                setListaDeCanciones([...listaDeCanciones, response.data])
                navegar("/canciones")
            }

        ).catch(e=>setErrors(e.response.data.errors))
    }

    return (
        <>
        <h2  className="text-center">Agrega una nueva Canción!</h2>
        <div className="d-flex justify-content-center" >
            
            <form className="row w-50" onSubmit={(e)=>AgregarCancion(e)}>
                <div className="mb-3 ">

                    <label  htmlFor="titulo">Título:</label>
                    <input type="text"name="titulo" id="titulo" value={data.titulo} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                    {errors.titulo && <p style={{color : "red"}}>{errors.titulo}</p>}
                
                </div>

               
                <div className="mb-3 ">

                    <label htmlFor="artista">Artista:</label>
                    <input type="text"name="artista" id="artista" value={data.artista} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                    {errors.artista && <p style={{color : "red"}}>{errors.artista}</p>}

                </div>

                <div className="mb-3 ">

                    <label htmlFor="anioLanzamiento">Lanzamiento:</label>
                    <input type="text"name="anioLanzamiento" id="anioLanzamiento" value={data.anioLanzamiento} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                    {errors.anioLanzamiento && <p style={{color : "red"}}>{errors.anioLanzamiento}</p>}
                
                </div>

                <div className="mb-3 ">

                    <label htmlFor="genero">Género:</label>
                    <input type="text"name="genero" id="genero" value={data.genero} onChange={(e)=>{actualizarEstado(e)}} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                    {errors.genero && <p style={{color : "red"}}>{errors.genero}</p>}
                
                </div>
                <button className="btn btn-success">Agregar Canción</button>
            </form>
        </div>
        </>
    )
}

export default FormularioCanciones