import { useState } from 'react';
import { useForm } from '../hooks/useForm';
interface FormularioContacto {
    name: string;
    email: string;
    message: string;
}
// Ejercicio 13
export default function ContactForm() {
    const { values, errors, handleChange, resetForm, validate } = useForm<FormularioContacto>({ 
        name: '', 
        email: '', 
        message: '' 
    });
    const [submitted, setSubmitted] = useState<FormularioContacto | null>(null);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (validate()) {
            setSubmitted(values);
            resetForm();
        }
    };
    return (
        <div>
            <h2>Formulario con custom hook</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <input 
                        name="name" 
                        placeholder="Nombre" 
                        value={values.name} 
                        onChange={handleChange} 
                    />
                    {errors.name && (
                        <span>{errors.name}</span>
                    )}
                </div>
                <div>
                    <input 
                        name="email" 
                        placeholder="Email" 
                        value={values.email} 
                        onChange={handleChange} 
                    />
                    {errors.email && (
                        <span>{errors.email}</span>
                    )}
                </div>
                <div>
                    <input 
                        name="message" 
                        placeholder="Mensaje" 
                        value={values.message} 
                        onChange={handleChange} 
                    />
                    {errors.message && (
                        <span>{errors.message}</span>
                    )}
                </div>
                <button type="submit">Enviar</button>
                <button type="button" onClick={resetForm}>Limpiar</button>
            </form>
            {submitted && (
                <p>Enviado: {JSON.stringify(submitted)}</p>
            )}
        </div>
    );
}
