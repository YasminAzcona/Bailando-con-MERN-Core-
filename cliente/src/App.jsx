import { useState } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import './App.css'
import CancionAPI from "./componentes/CancionAPI.jsx"
import ListaCanciones from "./views/ListaCanciones.jsx"
import UnaCancion from './views/UnaCancion.jsx'
import NoFound from './componentes/NoFound.jsx'
import FormularioCanciones from './views/FormularioCanciones.jsx'
import ActualizarFormulario from './views/ActualizarFormulario.jsx'
import NavBar from './componentes/NavBar.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'   // <-- import bootstrap here
import 'bootstrap/dist/js/bootstrap.bundle.min.js' // optional, for JS components like modals
import FormularioPlaylist from './views/FormularioPlaylist.jsx'
import ListaPlaylist from './views/ListaPlaylist.jsx'
import PlaylistAPI from './componentes/PlaylistAPI.jsx'
import UnaPlaylist from './views/UnaPlaylist.jsx'

function App() {
  const [listaDeCanciones, setListaDeCanciones]= useState([]);
  const [listaDePlaylist, setListaDePlaylist]= useState([]);

  return (
    <>
      <PlaylistAPI setListaDePlaylist={setListaDePlaylist}/>

      <CancionAPI setListaDeCanciones={setListaDeCanciones}/>

      <NavBar/>


      <Routes>
        <Route path="*" element={<NoFound/>}/>
        <Route path="/" element= {<h2 className='text-center'>Bienvenido!</h2>}/>
        <Route path="/canciones" element= {<ListaCanciones listaDeCanciones={listaDeCanciones}/>}/>
        <Route path="/canciones/nuevo" element={<FormularioCanciones listaDeCanciones={listaDeCanciones} setListaDeCanciones={setListaDeCanciones}/> } />
        <Route path="/canciones/:id" element={<UnaCancion listaDeCanciones={listaDeCanciones} setListaDeCanciones={setListaDeCanciones}/> } />
        <Route path="/canciones/nuevo" element={<FormularioCanciones listaDeCanciones={listaDeCanciones} setListaDeCanciones={setListaDeCanciones}/> } />
        <Route path="/canciones/actualizar/:id" element={<ActualizarFormulario listaDeCanciones={listaDeCanciones} setListaDeCanciones={setListaDeCanciones}/> } />
        <Route path="/playlist" element={<ListaPlaylist listaDePlaylist={listaDePlaylist} setListaDePlaylist={setListaDePlaylist}/> } />
        <Route path="/playlist/nuevo" element={<FormularioPlaylist listaDePlaylist={listaDePlaylist} setListaDePlaylist={setListaDePlaylist} listaDeCanciones={listaDeCanciones}/> } />
        <Route path="/playlist/:id" element={<UnaPlaylist listaDePlaylist={listaDePlaylist} setListaDePlaylist={setListaDePlaylist}/> } />
        

        
      </Routes>
    </>
  )
}

export default App
