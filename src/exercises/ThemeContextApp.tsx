import { useState, useContext, createContext } from 'react';
interface ThemeContextType {
    theme: string;
    toggleTheme: () => void;
}
// Ejercicio 11
const ThemeContext = createContext<ThemeContextType | null>(null);
function ComponenteA() {
    const context = useContext(ThemeContext);
    if (!context) return null;
    const { theme } = context;
    return (
        <div style={{ background: theme === 'light' ? '#eee' : '#333', color: theme === 'light' ? '#000' : '#fff', padding: 10 }}>
            Componente A ({theme})
        </div>
    );
}
function ComponenteB() {
    const context = useContext(ThemeContext);
    if (!context) return null;
    const { theme } = context;
    return (
        <div style={{ background: theme === 'light' ? '#ddd' : '#444', color: theme === 'light' ? '#000' : '#fff', padding: 10 }}>
            Componente B ({theme})
        </div>
    );
}
function ComponenteC() {
    const context = useContext(ThemeContext);
    if (!context) return null;
    const { theme, toggleTheme } = context;
    return (
        <div style={{ background: theme === 'light' ? '#ccc' : '#555', color: theme === 'light' ? '#000' : '#fff', padding: 10 }}>
            Componente C ({theme})
            <button onClick={toggleTheme}>
                Cambiar tema
            </button>
        </div>
    );
}
export default function ThemeContextApp() {
    const [theme, setTheme] = useState<string>('light');
    const toggleTheme = () => {
        setTheme((t) => {
            if (t === 'light') {
                return 'dark';
            }
            return 'light';
        });
    };
    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div>
                <h2>Tema con Context</h2>
                <ComponenteA />
                <ComponenteB />
                <ComponenteC />
            </div>
        </ThemeContext.Provider>
    );
}

