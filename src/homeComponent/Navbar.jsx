import "./Navbar.css";
import { useState } from "react";
import { NavLink } from "react-router-dom";

import { Link } from "react-router-dom";

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <div className="navbar-shell">
            <p><span>H</span>.studio /&gt;</p>

            <div className={`navbar-btns ${open ? "open" : ""}`}>
                <NavLink to="/" end>Home</NavLink>
                <NavLink to="/projects">Projects</NavLink>
                <NavLink to="/about">About</NavLink>
            </div>

            <Link className="contact-btn" to={"/#contact"}>Contact</Link>

            <div className="menu-toggle" onClick={() => setOpen(!open)}>
                ☰
            </div>
        </div>
    )
}

export default Navbar;