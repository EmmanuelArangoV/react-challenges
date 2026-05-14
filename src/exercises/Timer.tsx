import { useState, useEffect, useRef } from 'react';
// Ejercicio 6
export default function Timer() {
    const [seconds, setSeconds] = useState<number>(0);
    const [isRunning, setIsRunning] = useState<boolean>(false);
    const intervalRef = useRef<number | null>(null);
    useEffect(() => {
        if (isRunning) {
            intervalRef.current = window.setInterval(() => {
                setSeconds((prev) => {
                    return prev + 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        }
        return () => {
            if (intervalRef.current !== null) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning]);
    return (
        <div>
            <h2>Temporizador</h2>
            <p>Segundos: {seconds}</p>
            <button onClick={() => setIsRunning(true)}>
                Iniciar
            </button>
            <button onClick={() => setIsRunning(false)}>
                Pausar
            </button>
            <button onClick={() => { 
                setIsRunning(false); 
                setSeconds(0); 
            }}>
                Reiniciar
            </button>
        </div>
    );
}
