import type { ReactNode } from 'react';
import { useUser } from '../hooks/useUser';
interface ProtectedProps {
    children: ReactNode;
}
export default function ProtectedView({ children }: ProtectedProps) {
    const { isAuthenticated } = useUser();
    if (!isAuthenticated) {
        return <p>Debes iniciar sesión para ver este contenido</p>;
    }
    return (
        <div>
            {children}
        </div>
    );
}

