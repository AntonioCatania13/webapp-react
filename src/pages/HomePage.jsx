import { Link } from "react-router"

export default function HomePage() {
    return(
        <section className="container text-center py-5">
            <h1>Find your next game</h1>
            <p>Indica il numero di giocatori e il tempo a disposizione: ti consiglieremo il gioco perfetto.</p>
            {/*link per la lista dei giochi */}
            <Link className="btn my-color mt-3" to="/games">Consigliami un gioco</Link>
        </section>
    )
}