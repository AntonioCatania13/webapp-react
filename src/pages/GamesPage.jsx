import { useState, useEffect } from "react";
import GameCard from "../components/GameCard";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";

export default function GamesPage() {
    //memoria per hook
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    //hook decisionale in base al parametro nelle []
    useEffect(() => {
        //chiamata http
        async function fetchGames() {
            //controllo errori
            try {
                const response = await fetch("http://localhost:3000/games");
                //controllo della risposta
                if (!response.ok) {
                    throw new Error("Errore nel caricamento dei giochi");
                }
                const data = await response.json(); //conversione dei dati
                setGames(data);
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false);
            }
        }
        fetchGames();
    }, []); //solo una volta

    if (error) return (
    <section className="container">
        <h1>Lista dei giochi</h1>
        <div className="alert alert-danger">
            {error}
        </div>
    </section>);
    return(
        <section className="container">
            <h1>Lista dei giochi</h1>

            {loading && <Loader />}
            {error && <Alert message={error}/>}
            <div className="row g-3">
                {games.map((game) => (
                    <div className="col-12 col-md-6 col-lg-4" key={game.id}>
                        <GameCard game={game}/>
                    </div>
                ))}
            </div>
        </section>
    )
}