import { useState, useEffect } from 'react';
interface User {
    id: number;
    name: string;
    role: string;
}
// Ejercicio 3
const usersData: User[] = [
  { id: 1, name: "Ana", role: "Frontend" },
  { id: 2, name: "Carlos", role: "Backend" },
  { id: 3, name: "Maria", role: "Frontend" },
  { id: 4, name: "Juan", role: "DevOps" }
];
export default function UserSearch() {
    const [search, setSearch] = useState<string>('');
    // Derivamos el estado durante el renderizado (no usamos useEffect para esto)
    const users = usersData.filter((u) => {
        const matchName = u.name.toLowerCase().includes(search.toLowerCase());
        const matchRole = u.role.toLowerCase().includes(search.toLowerCase());
        return matchName || matchRole;
    });
    useEffect(() => {
        document.title = `${users.length} usuarios encontrados`;
    }, [users.length]);
    return (
        <div>
            <h2>Buscador de usuarios</h2>
            <input 
                placeholder="Buscar usuario..." 
                value={search} 
                onChange={(e) => {
                    setSearch(e.target.value);
                }} 
            />
            {users.length === 0 ? (
                <p>No hay resultados</p>
            ) : (
                <ul>
                    {users.map((u) => {
                        return (
                            <li key={u.id}>
                                {u.name} - {u.role}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
