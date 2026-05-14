import { useUser } from '../hooks/useUser';
export default function Navbar() {
    const { user } = useUser();
    return (
        <nav style={{ padding: '10px', background: '#f0f0f0', marginBottom: '20px' }}>
            {user ? <p>Bienvenido, {user.name}</p> : <p>No has iniciado sesión</p>}
        </nav>
    );
}

