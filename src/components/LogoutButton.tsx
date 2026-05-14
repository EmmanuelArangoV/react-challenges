import { useUser } from '../hooks/useUser';
export default function LogoutButton() {
    const { logout, isAuthenticated } = useUser();
    if (!isAuthenticated) {
        return null;
    }
    return (
        <button onClick={logout} style={{ marginTop: '10px' }}>
            Cerrar sesión
        </button>
    );
}
