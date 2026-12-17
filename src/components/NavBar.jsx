import { Link, useLocation } from "react-router-dom";
import "../css/Navbar.css"


function NavBar() {
    const location = useLocation()

    const handleHomeClick = () => {
        if (location.pathname === "/") {
            window.dispatchEvent(new CustomEvent("resetHome"))
        }
    }

    return <nav className="navbar">
        <div className="navbar-brand">
            <Link to="/" onClick={handleHomeClick}>MovieGlow</Link>
        </div>
        <div className="navbar-links">
            <Link to="/" className="nav-link" onClick={handleHomeClick}>Home</Link>
            <Link to="/favorites" className="nav-link">Favorites</Link>
        </div>
    </nav>
}


export default NavBar;