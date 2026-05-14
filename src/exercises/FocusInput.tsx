import { useState, useRef, useEffect } from 'react';
// Ejercicio 9
export default function FocusInput() {
    const [text, setText] = useState<string>('');
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (inputRef.current !== null) {
            inputRef.current.focus();
        }
    }, []);
    const handleFocus = () => {
        if (inputRef.current !== null) {
            inputRef.current.focus();
        }
    };
    return (
        <div>
            <h2>Input con foco automático</h2>
            <input 
                ref={inputRef} 
                value={text} 
                onChange={(e) => {
                    setText(e.target.value);
                }} 
            />
            <button onClick={handleFocus}>
                Enfocar buscador
            </button>
            <p>Texto: {text}</p>
        </div>
    );
}

