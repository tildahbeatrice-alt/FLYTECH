import "../styles/navbar.css"
import { Link } from "react-router-dom"
export default function NavBar (){
    return (
        <nav className="navbar">
            <h1 className="logo">FLYTECH</h1>
            <ul className="nav-links">
                <li> <Link to="/">Home</Link></li>
                <li> <Link to="/about">About</Link></li>
                <li> <Link to="/services">Services</Link></li>
                <li> <Link to="/contact">Contact</Link></li>
                
            </ul>

        </nav>
    )
}


// export default function NavBar (){
//     return (
//         <nav className="navbar">
//             <h1 className="logo">FLYTECH</h1>
//             <ul className="nav-links">
//                 <li><a href="#home">Home</a></li>
//                 <li> <a href="#about">About</a></li>
//                 <li> <a href="#services">Services</a></li>
//                 <li> <a href="#contact">Contacts</a></li>
//             </ul>

//         </nav>
//     )
// }
