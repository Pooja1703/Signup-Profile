
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div>Header</div>

            <div className="nav-links">
                <Link to="/">Signup</Link>
                <Link to="/profile">Profile</Link>
            </div>
        </nav>
    );
}

export default Navbar;
