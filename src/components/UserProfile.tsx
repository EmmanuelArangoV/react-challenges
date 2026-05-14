import { useUser } from '../hooks/useUser';
export default function UserProfile() {
    const { user } = useUser();
    if (!user) return <p>Inicia sesión para ver tu perfil</p>;
    return (
        <div>
            <h3>Perfil de Usuario</h3>
            <p>Nombre: {user.name}</p>
            <p>Email: {user.email}</p>
            <p>Rol: {user.role}</p>
        </div>
    );
}
