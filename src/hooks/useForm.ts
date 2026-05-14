import { useState, type ChangeEvent } from 'react';
// Ejercicio 13 (hook)
export function useForm<T extends Record<string, string>>(initialState: T) {
    const [values, setValues] = useState<T>(initialState);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setValues({ 
            ...values, 
            [e.target.name]: e.target.value 
        });
    };
    const resetForm = () => {
        setValues(initialState);
    };
    const validate = () => {
        const newErrors: Record<string, string> = {};
        for (const key in values) {
            if (!values[key]) {
                newErrors[key] = 'Campo obligatorio';
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    return { 
        values, 
        errors, 
        handleChange, 
        resetForm, 
        validate 
    };
}
