import { useEffect } from "react";
import { useState } from "react"

export default function GamesPage() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        async function fetchGames() {
            const response = await fetch("http://localhost:3000/games");
            const data = await response.json();
            setGames(data);
        }
        fetchGames();
    }, [])
    return(
        <section className="container">
            <h1>lista dei giochi</h1>
            <ul>
                {games.map((game) => (
                    <li key={game.id}>{game.name}</li>
                ))}
            </ul>
        </section>
    )
}