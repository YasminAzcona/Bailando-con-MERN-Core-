import axios from "axios"
import { useEffect } from "react"

const PlaylistAPI= ({setListaDePlaylist})=>{

    const getDataPlaylist=()=>{
        const URL= "http://localhost:8080/api/playlist"
        axios(URL).then(response=>{
            setListaDePlaylist(response.data)
        }).catch((e=> console.log(e)))
    }

    useEffect(()=>  {getDataPlaylist()},  [])
    return (
        <>
    
        </>
    )
}

export default PlaylistAPI