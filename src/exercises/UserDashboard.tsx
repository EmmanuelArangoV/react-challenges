// noinspection LossyEncoding

import { useState, useEffect, useMemo } from 'react';
interface DashUser {
    id: number;
    name: string;
    email: string;
    role: string;
    active: boolean;
}
// Ejercicio 15
export default function UserDashboard() {
    const [users, setUsers] = useState<DashUser[]>(() => {
        const saved = localStorage.getItem('dash_users');
        if (saved) {
            return JSON.parse(saved);
        }
        return [
            { id: 1, name: "Ana Pérez", email: "ana@email.com", role: "admin", active: true },
            { id: 2, name: "Luis", email: "luis@email.com", role: "user", active: false }
        ];
    });
    const [search, setSearch] = useState<string>('');
    const [roleFilter, setRoleFilter] = useState<string>('');
    const [activeFilter, setActiveFilter] = useState<string>('');
    useEffect(() => {
        localStorage.setItem('dash_users', JSON.stringify(users));
    }, [users]);
    const handleToggleState = (id: number) => {
        setUsers(
            users.map((u) => {
                if (u.id === id) {
                    return { ...u, active: !u.active };
                }
                return u;
            })
        );
    };
    const handleDelete = (id: number) => {
        setUsers(
            users.filter((u) => {
                return u.id !== id;
            })
        );
    };
    const displayedUsers = useMemo(() => {
        let res = users.filter((u) => {
            const matchName = u.name.toLowerCase().includes(search.toLowerCase());
            const matchEmail = u.email.toLowerCase().includes(search.toLowerCase());
            return matchName || matchEmail;
        });
        if (roleFilter) {
            res = res.filter((u) => {
                return u.role === roleFilter;
            });
        }
        if (activeFilter !== '') {
            res = res.filter((u) => {
                return u.active === (activeFilter === 'true');
            });
        }
        return res;
    }, [users, search, roleFilter, activeFilter]);
    const stats = useMemo(() => {
        return {
            total: users.length,
            active: users.filter((u) => u.active).length,
            inactive: users.filter((u) => !u.active).length,
            admins: users.filter((u) => u.role === 'admin').length
        };
    }, [users]);
    return (
        <div>
            <h2>Dashboard integrador</h2>
            <div style={{ marginBottom: 10 }}>
                <p>
                    Total: {stats.total} | 
                    Activos: {stats.active} | 
                    Inactivos: {stats.inactive} | 
                    Admins: {stats.admins}
                </p>
            </div>
            <div>
                <input 
                    placeholder="Buscar..." 
                    value={search} 
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }} 
                />
                <select 
                    value={roleFilter} 
                    onChange={(e) => {
                        setRoleFilter(e.target.value);
                    }}
                >
                    <option value="">Roles</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>
                <select 
                    value={activeFilter} 
                    onChange={(e) => {
                        setActiveFilter(e.target.value);
                    }}
                >
                    <option value="">Estados</option>
                    <option value="true">Activos</option>
                    <option value="false">Inactivos</option>
                </select>
            </div>
            <ul>
                {displayedUsers.map((u) => {
                    return (
                        <li key={u.id}>
                            {u.name} - {u.email} - {u.role} - {u.active ? 'Activo' : 'Inactivo'}
                            <button onClick={() => handleToggleState(u.id)}>
                                Cambiar estado
                            </button>
                            <button onClick={() => handleDelete(u.id)}>
                                Eliminar
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

