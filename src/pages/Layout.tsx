import { Outlet } from 'react-router-dom';

function Layout() {
    return (
        <div>
            <Outlet /> {/* Ici s'affiche <Home />, <About />, etc. */}
        </div>
    );
}

export default Layout
