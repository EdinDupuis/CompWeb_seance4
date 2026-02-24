import { Link } from 'react-router-dom';

function Home() {

    return (
        <div>
            <h1>Bienvenue sur ce site</h1>

            <nav>
                <ul>
                    <li>
                        <Link to="/posts">Posts</Link>
                    </li>
                    <li>
                        <Link to="/about">À propos</Link>
                    </li>
                </ul>
            </nav>
        </div>
    );
}

export default Home