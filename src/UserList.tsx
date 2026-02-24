import { useState, useEffect } from 'react';
import {Link} from "react-router-dom";

interface User{
    id: number;
    name: string;
    email: string;
    phone: string;
}

function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);


    function handleRefresh() {
        setRefreshKey(key => key + 1);
    }

    useEffect(() => {
        async function fetchUsers() {
            try {
                setLoading(true);
                setError(null);

                const response = await fetch('https://jsonplaceholder.typicode.com/users');

                // Vérifier si la réponse est OK
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }

                const data = await response.json();
                setUsers(data);

            } catch (error: unknown) {
                setError(error.message); // error ? idk
                console.error('Erreur de fetch:', error);

            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, [refreshKey]);

    // Gérer les différents états
    if (loading) {
        return <div>Chargement...</div>;
    }

    if (error) {
        return <div>Erreur : {error}</div>;
    }

    return <div>
        <h1>Liste des Utilisateurs</h1>

        <button onClick={handleRefresh}>Rafraîchir</button>

        {loading && <p>Chargement...</p>}

        {error && <p style={{color: 'red'}}>Erreur : {error}</p>}

        {!loading && !error && (
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        <h3>{user.name}</h3>
                        <p>Email : {user.email}</p>
                        <p>Tél : {user.phone}</p>
                    </li>
                    // lien cliquable vers /posts/:id
                ))}
            </ul>
        )}
        <Link to="/">Retour à l'accueil</Link>
    </div>
        ;
}

export default UserList