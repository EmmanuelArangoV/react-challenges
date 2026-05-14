import { useReducer, useState } from 'react';
interface TaskItem {
    id: number;
    title: string;
    completed: boolean;
}
type TaskAction = 
    | { type: 'ADD_TASK'; payload: string }
    | { type: 'TOGGLE_TASK'; payload: number }
    | { type: 'EDIT_TASK'; payload: { id: number; title: string } }
    | { type: 'DELETE_TASK'; payload: number }
    | { type: 'CLEAR_COMPLETED' };
const initialState: TaskItem[] = [];
// Ejercicio 10
const reducer = (state: TaskItem[], action: TaskAction): TaskItem[] => {
    switch (action.type) {
        case 'ADD_TASK':
            return [
                ...state, 
                { id: Date.now(), title: action.payload, completed: false }
            ];
        case 'TOGGLE_TASK':
            return state.map((t) => {
                if (t.id === action.payload) {
                    return { ...t, completed: !t.completed };
                }
                return t;
            });
        case 'EDIT_TASK':
            return state.map((t) => {
                if (t.id === action.payload.id) {
                    return { ...t, title: action.payload.title };
                }
                return t;
            });
        case 'DELETE_TASK':
            return state.filter((t) => {
                return t.id !== action.payload;
            });
        case 'CLEAR_COMPLETED':
            return state.filter((t) => {
                return !t.completed;
            });
        default:
            return state;
    }
};
export default function TaskReducer() {
    const [tasks, dispatch] = useReducer(reducer, initialState);
    const [text, setText] = useState<string>('');
    const handleAdd = () => {
        if (text) {
            dispatch({ type: 'ADD_TASK', payload: text });
            setText('');
        }
    };
    return (
        <div>
            <h2>Tareas con Reducer</h2>
            <input 
                value={text} 
                onChange={(e) => {
                    setText(e.target.value);
                }} 
            />
            <button onClick={handleAdd}>
                Agregar
            </button>
            <button onClick={() => {
                dispatch({ type: 'CLEAR_COMPLETED' });
            }}>
                Limpiar completadas
            </button>
            <ul>
                {tasks.map((t) => {
                    return (
                        <li key={t.id}>
                            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>
                                {t.title}
                            </span>
                            <button onClick={() => {
                                dispatch({ type: 'TOGGLE_TASK', payload: t.id });
                            }}>
                                Marcar
                            </button>
                            <button onClick={() => {
                                dispatch({ type: 'DELETE_TASK', payload: t.id });
                            }}>
                                Eliminar
                            </button>
                            <button onClick={() => {
                                const newTitle = prompt('Nuevo título', t.title);
                                if (newTitle) {
                                    dispatch({ type: 'EDIT_TASK', payload: { id: t.id, title: newTitle } });
                                }
                            }}>
                                Editar
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

