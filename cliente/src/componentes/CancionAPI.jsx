import axios from "axios"
import { useEffect } from "react"

const CancionAPI= ({setListaDeCanciones})=>{

    const getDataCancion=()=>{
        const URL= "http://localhost:8080/api/canciones"
        axios(URL).then(response=>{
            setListaDeCanciones(response.data)
        }).catch((e=> console.log(e)))
    }

    useEffect(()=>  {getDataCancion()},  [])
    return (
        <>
    
        </>
    )
}

export default CancionAPI