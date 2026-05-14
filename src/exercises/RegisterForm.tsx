import { useState } from 'react';
interface FormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}
// Ejercicio 2
export default function RegisterForm() {
    const [formData, setFormData] = useState<FormData>({ 
        name: '', 
        email: '', 
        password: '', 
        confirmPassword: '' 
    });
    const [submittedData, setSubmittedData] = useState<FormData | null>(null);
    const isValid = 
        formData.name !== '' && 
        formData.email.includes('@') && 
        formData.password.length >= 8 && 
        formData.password === formData.confirmPassword;
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmittedData(formData);
    };
    return (
        <div>
            <h2>Formulario de registro</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    placeholder="Nombre" 
                    value={formData.name} 
                    onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                    }} 
                />
                <input 
                    placeholder="Correo electrónico" 
                    value={formData.email} 
                    onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                    }} 
                />
                <input 
                    type="password" 
                    placeholder="Contraseña" 
                    value={formData.password} 
                    onChange={(e) => {
                        setFormData({ ...formData, password: e.target.value });
                    }} 
                />
                <input 
                    type="password" 
                    placeholder="Confirmar contraseña" 
                    value={formData.confirmPassword} 
                    onChange={(e) => {
                        setFormData({ ...formData, confirmPassword: e.target.value });
                    }} 
                />
                <button type="submit" disabled={!isValid}>
                    Registrar
                </button>
            </form>
            {submittedData && (
                <div>
                    <h3>Resumen de registro:</h3>
                    <p>Nombre: {submittedData.name}</p>
                    <p>Correo: {submittedData.email}</p>
                </div>
            )}
        </div>
    );
}

