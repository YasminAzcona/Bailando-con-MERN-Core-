import { Link } from "react-router-dom";


const ListaCanciones =({listaDeCanciones})=>{
    
    return(
        <>
        <h2 className="text-center">Todas las canciones</h2>
        <div className="d-flex justify-content-center m-3">
            <ul className="list-group w-50 list-group-item-action list-group-item-dark ">
                {listaDeCanciones.map( (cancion, index) => 
                    <li className="list-group-item" key={index}>
                        <Link to={`/canciones/${cancion._id}`}>{cancion.titulo} </Link>
                        <span>by {cancion.artista} {`( ${cancion.genero} )`}</span>
                    </li>)
                }
            </ul>
        </div>

        </>
    )
}


export default ListaCanciones;