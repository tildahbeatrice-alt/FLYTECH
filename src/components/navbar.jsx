import "../styles/navbar.css"

export default function NavBar (){
    return (
        <nav className="navbar">
            <h1 className="logo">FLYTECH</h1>
            <ul className="nav-links">
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contacts</li>
            </ul>

        </nav>
    )
}