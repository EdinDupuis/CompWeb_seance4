import { Outlet } from 'react-router-dom';

function Layout() {
    return (
        <div>
            <main>
                <Outlet/> {/* Ici s'affiche <Home />, <About />, etc. */}
            </main>

        <footer>
            <p>&copy; 2026 : site créé par Edin Dupuis</p>
        </footer>
        </div>
    );
}

export default Layout
