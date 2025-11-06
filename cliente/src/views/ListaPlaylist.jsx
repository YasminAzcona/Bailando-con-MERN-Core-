import { Link } from "react-router-dom";
import NoFound from "../componentes/NoFound";

const ListaPlaylist =({listaDePlaylist, setListaDePlaylist})=>{
    const hayPlaylists = listaDePlaylist && listaDePlaylist.length > 0
    return(
        <>
        <h2 className="text-center">Tus Playlist</h2>
        <div className="d-flex justify-content-center m-3" >
            {hayPlaylists ? (
            
                <ul className="list-group w-50">
                    {listaDePlaylist.map((playlist) => (
                        <li className="list-group-item list-group-item-action list-group-item-dark" key={playlist._id}>
                            <Link className="text-decoration-none text-dark" to={`/playlist/${playlist._id}`}>
                                {playlist.nombre}
                            </Link>
                        </li>
                    ))}
                </ul>
            ): (<NoFound />)
            }
        </div>

        </>
        
        
    )
}


export default ListaPlaylist;