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
            <nav className="navbar navbar-expand color-header">
                <div className="container">
                    <Link className="navbar-brand" to ="/">Next Game</Link>
                    <ul className="navbar-nav">
                        {navLinks.map((item) =>(
                        <li className="nav-item" key={item.path}>
                            <NavLink className="nav-link" to={item.path}>{item.label}</NavLink>
                        </li>
                        ))}
                    </ul>
                </div>

            </nav>
        </header>
    )
}