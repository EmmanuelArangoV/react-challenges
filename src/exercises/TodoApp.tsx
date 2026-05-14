import { useState, useEffect } from 'react';
interface Task {
    id: number;
    title: string;
    completed: boolean;
}
// Ejercicio 4
export default function TodoApp() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem('tasks');
        if (saved) {
            return JSON.parse(saved);
        }
        return [];
    });
    const [text, setText] = useState<string>('');
    const [filter, setFilter] = useState<string>('all');
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);
    const handleAdd = () => {
        if (!text.trim()) {
            return;
        }
        const newTask: Task = { 
            id: Date.now(), 
            title: text, 
            completed: false 
        };
        setTasks([...tasks, newTask]);
        setText('');
    };
    const handleToggle = (id: number) => {
        const updatedTasks = tasks.map((t) => {
            if (t.id === id) {
                return { ...t, completed: !t.completed };
            }
            return t;
        });
        setTasks(updatedTasks);
    };
    const handleDelete = (id: number) => {
        const filtered = tasks.filter((t) => {
            return t.id !== id;
        });
        setTasks(filtered);
    };
    const filteredTasks = tasks.filter((t) => {
        if (filter === 'all') {
            return true;
        }
        if (filter === 'completed') {
            return t.completed;
        }
        return !t.completed;
    });
    return (
        <div>
            <h2>Lista de tareas</h2>
            <input 
                value={text} 
                onChange={(e) => {
                    setText(e.target.value);
                }} 
            />
            <button onClick={handleAdd}>
                Agregar
            </button>
            <div>
                <button onClick={() => setFilter('all')}>Todas</button>
                <button onClick={() => setFilter('pending')}>Pendientes</button>
                <button onClick={() => setFilter('completed')}>Completadas</button>
            </div>
            <ul>
                {filteredTasks.map((t) => {
                    return (
                        <li key={t.id}>
                            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>
                                {t.title}
                            </span>
                            <button onClick={() => handleToggle(t.id)}>
                                Marcar
                            </button>
                            <button onClick={() => handleDelete(t.id)}>
                                Eliminar
                            </button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
