import { Link, NavLink } from "react-router";

//link navbar il testo che mostra e la rotta 
const navLinks = [
    {
        label: "Home",
        path: "/"
    },
    {
        label: "Giochi",
        path: "/games"
    },
]

export default function AppHeader() {
    return (
        <header>
            <nav className="navbar navbar-expand my-color">
                <div className="container">
                    {/*logo con posibilita di tornare alla home */}
                    <Link className="navbar-brand fs-2" to ="/">Next Game</Link>
                    <ul className="navbar-nav">
                        {/*metodo per mostrare i link con il testo con la sua destinazione*/}
                        {navLinks.map((link) =>(
                        <li className="nav-item" key={link.path}>
                            {/*indicatore della pagina attuale */}
                            <NavLink 
                            className={({ isActive }) => 
                            `fs-5 nav-link text-dark ${isActive ? 'fw-bold' : ''}`
                            }
                            to={link.path}>{link.label}</NavLink>
                        </li>
                        ))}
                    </ul>
                    <button className="btn btn-outline-dark rounded-3" type="button">Accedi</button>
                </div>
            </nav>
        </header>
    )
}