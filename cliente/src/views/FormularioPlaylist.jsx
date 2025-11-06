import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"


const FormularioPlaylist=({listaDePlaylist, setListaDePlaylist, listaDeCanciones})=>{
    const [data, setData]= useState({nombre : "", canciones: []})
    const [errors, setErrors]= useState({})

    const navegar = useNavigate();

    const agregarCancion= (e)=>{
        const {checked, value} = e.target;
        setData(prev =>({...prev, canciones : checked? [...prev.canciones, value] : prev.canciones.filter(id=> id !=value)}))
    }

    const actualizarEstado= (e)=>{
        setData({...data,[e.target.name] : e.target.value})
    }

    const AgregarPlaylist= (e)=>{
        e.preventDefault();
        const URL = "http://localhost:8080/api/playlist"
        axios.post(URL, data).then(
            response=> {
                setListaDePlaylist([...listaDePlaylist, response.data])
                navegar("/playlist")
            }

        ).catch(e=>setErrors(e.response.data.errors))
    }

    return (
        <>
        <h2  className="text-center">Crea tu nueva Playlist!</h2>
        <div className="d-flex justify-content-center" >
            <form className="row w-50" onSubmit={AgregarPlaylist}>
                <div className="mb-3 ">
                    <label htmlFor="nombre">Nombra tu Playlist:</label>
                    <input type="text" name="nombre" id="nombre" value={data.nombre} onChange={actualizarEstado} className="form-control form-control-lg" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
                    {errors.nombre && <p style={{color : "red"}}>{errors.nombre}</p>}
                </div>

                <div className="mb-3 ">
                    <h2  className="text-center">Selecciona tus canciones</h2>

                    {listaDeCanciones.map((cancion)=> (
                        <div className="form-check" key={cancion._id}>
                            <input className="form-check-input" type="checkbox" value={cancion._id} id={cancion._id} onChange={agregarCancion}/>
                            <label className="form-check-label" htmlFor={cancion._id}>{cancion.titulo}</label>
                        </div>
                    ))}
                    
                </div>

                
                <button className="btn btn-success">Crear Playlist</button>
            </form>
        </div>
        </>    
        
    )
}

export default FormularioPlaylist