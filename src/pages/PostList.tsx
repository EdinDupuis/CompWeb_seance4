import { useState, useEffect } from 'react';

interface Post{
    Userid: number;
    id: number;
    title: string;
    body: string;
}

function PostList() {
    const [posts, setPosts] = useState<Post[]>([]);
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

                const response = await fetch('https://jsonplaceholder.typicode.com/posts');

                // Vérifier si la réponse est OK
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }

                const data = await response.json();
                setPosts(data);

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
        <h1>Liste des posts d'utilisateurs</h1>

        <button onClick={handleRefresh}>Rafraîchir</button>

        {loading && <p>Chargement...</p>}

        {error && <p style={{color: 'red'}}>Erreur : {error}</p>}

        {!loading && !error && (
            <ul>
                {posts.map(post => (
                    <li key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                    </li>
                ))}
            </ul>
        )}
    </div>
        ;
}

export default PostList