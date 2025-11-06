import { NavLink } from "react-router-dom";
import styles from "./../css/NavBar.module.css"


const NavBar =()=>{
    return(
        <>
        <nav className={`navbar bg-dark border-bottom border-body ${styles.nav}`} data-bs-theme="dark" >
            <div className="container-fluid">
                <ul className="navbar-nav d-flex flex-row justify-content-evenly align-items-center gap-4 w-100">
                    <li className="nav-item">
                        <NavLink className="nav-link"  to={"/canciones"}>Biblioteca </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/playlist"}>Playlist</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/canciones/nuevo"}>Nueva Canción</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={"/playlist/nuevo"}>Nueva Playlist</NavLink>
                    </li>
                </ul>
            </div>
            
        </nav>
        
        
        </>
    )
}

export default NavBar