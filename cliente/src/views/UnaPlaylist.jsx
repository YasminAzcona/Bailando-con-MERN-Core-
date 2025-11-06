import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"
import { useEffect, useState } from "react";
import NoFound from "../componentes/NoFound";
import { Link } from "react-router-dom";

const  UnaPlaylist=({listaDePlaylist, setListaDePlaylist})=>{
    const [playlist, setPlaylist] = useState({})
    const [error, setError] = useState("")


    const navegar = useNavigate()
    const {id} = useParams();
    const URL = `http://localhost:8080/api/playlist/${id}`


    const getData= ()=>{
        axios(URL).then(response=>
            setPlaylist(response.data)
        ).catch(e=> setError(e))
    }

    const eliminarPlaylist =() =>{
        axios.delete(URL).then(response=>{

            setListaDePlaylist(listaDePlaylist.filter(playlist=> playlist._id !== id))
            navegar("/playlist")

        }
        ).catch(e=> setError(e))
    }


    const actualizarPlaylist= ()=>{
        navegar(`/playlist/actualizar/${id}`)
    }

    useEffect(()=>{ getData()},[])

    if(error){
        return <NoFound/>
    }
   
    return(
        <>
         <h2 className="text-center">Detalle de la Playlist</h2>
        <div className="row d-flex justify-content-center p-4">
             <div className="card w-50 ">
                <div className="card-body">
                    <h3 className="card-title">Playlist: {playlist.nombre}</h3>
                    <h4 className="card-subtitle">Canciones:</h4>
                    {playlist.canciones?.map((cancion, index)=>(
                        <li className="list-group-item" key={index}>
                        <Link to={`/canciones/${cancion._id}`}>{cancion.titulo} </Link>
                        <span>by {cancion.artista} {`( ${cancion.genero} )`}</span>
                    </li>
                    ))}
                    
                    <div className="card-body">
                        <button className="btn btn-danger" onClick={eliminarPlaylist}>Eliminar</button>
                            
                    </div>
                
                </div>
            </div>
        </div>
       
        
        
        </>
    )
}



export default UnaPlaylist