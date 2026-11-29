import { Link } from "react-router"

export default function HomePage() {
    return(
        <section className="container text-center py-5">
            <h1>Find your next game</h1>
            <p>Tell us how many you are and how much time you have, and we'll find the right game for you.</p>
            <Link className="btn " to="/games">recommend a game to me</Link>
        </section>
    )
}