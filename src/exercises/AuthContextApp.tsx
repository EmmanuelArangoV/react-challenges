import { useState, useContext, createContext } from 'react';
interface AuthContextType {
    user: string | null;
    login: (name: string) => void;
    logout: () => void;
}
// Ejercicio 12
const AuthContext = createContext<AuthContextType | null>(null);
function Login() {
    const context = useContext(AuthContext);
    const [name, setName] = useState<string>('');
    if (!context) return null;
    const { login } = context;
    return (
        <div>
            <input 
                placeholder="Nombre" 
                value={name} 
                onChange={(e) => {
                    setName(e.target.value);
                }} 
            />
            <button onClick={() => {
                login(name);
            }}>
                Iniciar sesión
            </button>
        </div>
    );
}
function Profile() {
    const context = useContext(AuthContext);
    if (!context) return null;
    const { user, logout } = context;
    if (!user) {
        return <Login />;
    }
    return (
        <div>
            <p>Perfil de: {user}</p>
            <button onClick={logout}>
                Cerrar sesión
            </button>
        </div>
    );
}
export default function AuthContextApp() {
    const [user, setUser] = useState<string | null>(null);
    return (
        <AuthContext.Provider value={{ 
            user, 
            login: setUser, 
            logout: () => {
                setUser(null);
            }
        }}>
            <div>
                <h2>Autenticación con Context</h2>
                <Profile />
            </div>
        </AuthContext.Provider>
    );
}

