import { Outlet } from "react-router"
import AppHeader from "../components/AppHeader"


export default function AppLayout() {
    return (
        <div>
            <AppHeader />
            <main>
                <Outlet />
            </main>
            <footer>app footer</footer>
        </div>
    )
}