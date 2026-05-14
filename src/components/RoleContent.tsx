import { useUser } from '../hooks/useUser';
export default function RoleContent() {
    const { user } = useUser();
    if (!user) return null;
    return (
        <div>
            {user.role === 'admin' && <p>Panel de administración</p>}
            {user.role === 'student' && <p>Panel del estudiante</p>}
            {user.role === 'guest' && <p>Vista de invitado</p>}
        </div>
    );
}

