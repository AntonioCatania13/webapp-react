import { Link } from "react-router";
import boardGame from "../assets/board-games.jpg"

export default function GameCard({ game }) {
  return (
    <div className="card h-100">
      <img className="card-img-top game-img object-fit-cover" src={game.image || boardGame} alt={game.name} />
      <div className="card-body">
        <Link to={`/games/${game.id}`} className="text-decoration-none text-dark">
          <h3 className="card-title">{game.name}</h3>
        </Link>
        <ul className="list-unstyled">
          <li>
            da {game.playersMin} a {game.playersMax} giocatori
          </li>
          <li>{game.time} minuti</li>
        </ul>
      </div>
    </div>
  );
}
