import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { useEffect, useState } from "react";
import NoFound from "../componentes/NoFound";

const UnaCancion=({listaDeCanciones, setListaDeCanciones})=>{
    const [persona, setPersona] = useState({})
    const [error, setError] = useState("")


    const navegar = useNavigate()
    const {id} = useParams();
    const URL = `http://localhost:8080/api/canciones/${id}`


    const getData= ()=>{
        axios(URL).then(response=>
            setPersona(response.data)
        ).catch(e=> setError(e))
    }

    const eliminarCanción =() =>{
        axios.delete(URL).then(response=>{

            setListaDeCanciones(listaDeCanciones.filter(cancion=> cancion._id !== id))
            navegar("/canciones")

        }
        ).catch(e=> setError(e))
    }


    const actualizarCanción= ()=>{
        navegar(`/canciones/actualizar/${id}`)
    }

    useEffect(()=>{ getData()},[])

    if(error){
        return <NoFound/>
    }
   
    return(
        <>
         <h2 className="text-center">Detalle de la Canción</h2>
        <div className="row d-flex justify-content-center p-4">
             <div className="card w-25 ">
                <div className="card-body">
                    <h3 className="card-title">Titulo: {persona.titulo}</h3>
                    <h4 className="card-subtitle">Artista: {persona.artista}</h4>
                    <p className="card-text">Año de Lazamiento: {persona.anioLanzamiento}</p>
                    <p className="card-text">Género: {persona.genero}</p>
                    
                    <div className="card-body d-flex justify-content-between">
                        <button className="btn btn-secondary" onClick={actualizarCanción}>Editar</button>
                        <button className="btn btn-danger" onClick={eliminarCanción}>Eliminar</button>
                            
                    </div>
                
                </div>
            </div>
        </div>
       
        
        
        </>
    )
}



export default UnaCancion