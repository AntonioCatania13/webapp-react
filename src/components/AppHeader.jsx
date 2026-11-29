import { Bold } from "lucide-react";
import { Link, NavLink } from "react-router";

const navLinks = [
    {
        label: "Home",
        path: "/"
    },
    {
        label: "Games",
        path: "/games"
    },
]

export default function AppHeader() {
    return (
        <header>
            <nav className="navbar navbar-expand my-color">
                <div className="container">
                    <Link className="navbar-brand fs-2" to ="/">Next Game</Link>
                    <ul className="navbar-nav">
                        {navLinks.map((item) =>(
                        <li className="nav-item" key={item.path}>
                            <NavLink 
                            className={({ isActive }) => 
                            `fs-5 nav-link text-dark ${isActive ? 'fw-bold' : ''}`
                            }
                            to={item.path}>{item.label}</NavLink>
                        </li>
                        ))}
                    </ul>
                    <button className="btn btn-outline-dark rounded-3" type="button">Login</button>
                </div>
            </nav>
        </header>
    )
}