import { Outlet } from "react-router"

export default function AppLayout() {
    return (
        <div>
            <header>App header</header>
            <main>
                <Outlet />
            </main>
            <footer>app footer</footer>
        </div>
    )
}