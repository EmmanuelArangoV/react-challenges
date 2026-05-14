import { useFetch } from '../hooks/useFetch';
interface PostRecord {
    id: number;
    title: string;
}
// Ejercicio 14
export default function PostList() {
    const { data, loading, error } = useFetch<PostRecord[]>('https://jsonplaceholder.typicode.com/posts');
    if (loading) {
        return <p>Cargando posts...</p>;
    }
    if (error) {
        return <p>Error al cargar posts</p>;
    }
    return (
        <div>
            <h2>Posts con custom hook</h2>
            <ul>
                {data?.slice(0, 10).map((p) => {
                    return (
                        <li key={p.id}>
                            {p.title}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
