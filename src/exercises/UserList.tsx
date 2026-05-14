import { useState, useEffect } from 'react';
interface ApiUser {
    id: number;
    name: string;
    email: string;
    address: {
        city: string;
    };
}
// Ejercicio 5
export default function UserList() {
    const [users, setUsers] = useState<ApiUser[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<boolean>(false);
    useEffect(() => {
        let isMounted = true;
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                if (!res.ok) {
                    throw new Error();
                }
                return res.json();
            })
            .then((data) => {
                if (isMounted) {
                    setUsers(data);
                    setLoading(false);
                }
            })
            .catch(() => {
                if (isMounted) {
                    setError(true);
                    setLoading(false);
                }
            });
        return () => { 
            isMounted = false; 
        };
    }, []);
    if (loading) {
        return <p>Cargando usuarios...</p>;
    }
    if (error) {
        return <p>Error al cargar usuarios</p>;
    }
    return (
        <div>
            <h2>Lista de usuarios API</h2>
            <ul>
                {users.map((u) => {
                    return (
                        <li key={u.id}>
                            {u.name} - {u.email} ({u.address.city})
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
