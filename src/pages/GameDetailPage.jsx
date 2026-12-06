import { useEffect } from "react";
import { useState } from "react"
import { useParams } from "react-router"
import { Link } from "react-router"
import { backendApi } from "../libs/vars" 
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import boardGame from "../assets/board-games.jpg"

export default function GameDetailPage() {
    const { id } = useParams()
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchGame() {
            try {
                const response = await fetch(`${backendApi}games/${id}`);
                if (response.status === 404) {
                    throw new Error("Gioco non trovato")
                }
                if (!response.ok) {
                    throw new Error("Errore nel caricamento del gioco");    
                }    
                const data = await response.json();
                setGame(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchGame()
    }, [id])
    return(
        <section className="container">
            {loading && <Loader />}
            {error && <Alert message={error}/>}
            {game && 
            <article>
                <div>
                    <img className="img-fluid" src={game.image || boardGame} alt={game.name} />
                </div>
                <h1>{game.name}</h1>
                <ul className="list-unstyled">
                    <li>da {game.playersMin} a {game.playersMax} giocatori</li>
                    <li>Tempo medio di una partita {game.time} minuti</li>
                    <li>Età minima {game.ageMin} anni</li>
                    <li>Difficoltà {game.difficulty} su 5</li>
                    <li>Categoria {game.category.name}</li>
                </ul>
                {game.description && <p>{game.description }</p>}
                <Link to="/games" className="btn btn-outline-dark rounded-3">Torna alla lista</Link>
            </article>
            }
        </section>
    )
}