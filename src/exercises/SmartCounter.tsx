import { useState } from 'react';
// Ejercicio 1
export default function SmartCounter() {
    const [count, setCount] = useState<number>(0);
    const handleIncrement = () => {
        setCount((count) => {
            return count + 1;
        });
    };
    const handleDecrement = () => {
        setCount((count) => {
            if (count > 0) {
                return count - 1;
            }
            return 0;
        });
    };
    const handleReset = () => {
        setCount(0);
    };
    return (
        <div>
            <h2>Contador inteligente</h2>
            <p>Contador: {count}</p>
            {count >= 10 && (
                <p>Has llegado al límite recomendado</p>
            )}
            <button onClick={handleIncrement}>Incrementar</button>
            <button onClick={handleDecrement}>Disminuir</button>
            <button onClick={handleReset}>Reiniciar</button>
        </div>
    );
}

