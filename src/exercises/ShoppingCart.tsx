import { useState, useMemo } from 'react';
interface CartProduct {
    id: number;
    name: string;
    price: number;
    quantity: number;
}
// Ejercicio 7
const initialProducts: CartProduct[] = [
    { id: 1, name: "Teclado", price: 120, quantity: 1 },
    { id: 2, name: "Mouse", price: 50, quantity: 2 }
];
export default function ShoppingCart() {
    const [cart, setCart] = useState<CartProduct[]>(initialProducts);
    const handleIncrease = (id: number) => {
        setCart(
            cart.map((p) => {
                if (p.id === id) {
                    return { ...p, quantity: p.quantity + 1 };
                }
                return p;
            })
        );
    };
    const handleDecrease = (id: number) => {
        setCart(
            cart.map((p) => {
                if (p.id === id && p.quantity > 1) {
                    return { ...p, quantity: p.quantity - 1 };
                }
                return p;
            })
        );
    };
    const handleRemove = (id: number) => {
        setCart(
            cart.filter((p) => {
                return p.id !== id;
            })
        );
    };
    const totalProducts = useMemo(() => {
        return cart.reduce((acc, p) => {
            return acc + p.quantity;
        }, 0);
    }, [cart]);
    const totalGeneral = useMemo(() => {
        return cart.reduce((acc, p) => {
            return acc + (p.price * p.quantity);
        }, 0);
    }, [cart]);
    return (
        <div>
            <h2>Carrito de compras</h2>
            <ul>
                {cart.map((p) => {
                    return (
                        <li key={p.id}>
                            {p.name} - Precio: {p.price} - Cantidad: {p.quantity} - Subtotal: {p.price * p.quantity}
                            <button onClick={() => handleIncrease(p.id)}>+</button>
                            <button onClick={() => handleDecrease(p.id)}>-</button>
                            <button onClick={() => handleRemove(p.id)}>Eliminar</button>
                        </li>
                    );
                })}
            </ul>
            <p>Total productos: {totalProducts}</p>
            <p>Total general: {totalGeneral}</p>
        </div>
    );
}
