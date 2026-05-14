import { useState } from 'react';
import { useUser } from '../hooks/useUser';
export default function LoginButton() {
    const { login, isLoading, error, isAuthenticated } = useUser();
    const [name, setName] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [role, setRole] = useState<string>('student');
    if (isAuthenticated) {
        return null;
    }
    const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        login({ 
            name: name, 
            email: email, 
            role: role 
        });
    };
    return (
        <div style={{ padding: '10px', border: '1px solid #ccc', marginTop: '10px' }}>
            <h3>Formulario de Inicio de Sesión</h3>
            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Nombre:</label>
                    <input 
                        placeholder="Ej. Ana Pérez"
                        value={name} 
                        onChange={(e) => {
                            setName(e.target.value);
                        }} 
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Email:</label>
                    <input 
                        placeholder="Ej. ana@email.com"
                        value={email} 
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }} 
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Rol:</label>
                    <select 
                        value={role} 
                        onChange={(e) => {
                            setRole(e.target.value);
                        }}
                    >
                        <option value="student">Estudiante</option>
                        <option value="admin">Administrador</option>
                        <option value="guest">Invitado</option>
                    </select>
                </div>
                <button type="submit" disabled={isLoading}>
                    {isLoading ? 'Iniciando sesión...' : 'Ingresar'}
                </button>
                {error && (
                    <p style={{ color: 'red' }}>
                        Error: {error}
                    </p>
                )}
            </form>
        </div>
    );
}
