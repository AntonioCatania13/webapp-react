import { Link } from "react-router";//per i link
import { Frown } from "lucide-react";//icone
export default function NotFoundPage() {
    return(
        <section className="container text-center py-5">
            {/*icona */}
            <Frown size={100} className="text-secondary mb-3"></Frown>
            <h1 className="display-1">404</h1>
            <h2>Pagina non trovata</h2>
            <p>La pagina che cerchi non esiste o è stata spostata</p>
            {/*link di reindirizzamento */}
            <Link className="btn btn-primary" to="/">Torna alla Home</Link>
        </section>
    )
}