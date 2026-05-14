// noinspection LossyEncoding

import { useState, useMemo } from 'react';
interface Product {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
}
// Ejercicio 8
const productsData: Product[] = [
    { id: 1, name: "Laptop", category: "Tecnología", price: 2500, stock: 5 },
    { id: 2, name: "Silla", category: "Muebles", price: 150, stock: 0 },
    { id: 3, name: "Mouse", category: "Tecnología", price: 20, stock: 20 },
    { id: 4, name: "Mesa", category: "Muebles", price: 300, stock: 2 }
];
export default function ProductFilter() {
    const [search, setSearch] = useState<string>('');
    const [category, setCategory] = useState<string>('');
    const [sort, setSort] = useState<string>('asc');
    const [inStock, setInStock] = useState<boolean>(false);
    const filteredProducts = useMemo(() => {
        let result = productsData.filter((p) => {
            return p.name.toLowerCase().includes(search.toLowerCase());
        });
        if (category) {
            result = result.filter((p) => {
                return p.category === category;
            });
        }
        if (inStock) {
            result = result.filter((p) => {
                return p.stock > 0;
            });
        }
        result.sort((a, b) => {
            if (sort === 'asc') {
                return a.price - b.price;
            } else {
                return b.price - a.price;
            }
        });
        return result;
    }, [search, category, sort, inStock]);
    return (
        <div>
            <h2>Filtro de productos</h2>
            <input 
                placeholder="Buscar producto" 
                value={search} 
                onChange={(e) => {
                    setSearch(e.target.value);
                }} 
            />
            <select 
                value={category} 
                onChange={(e) => {
                    setCategory(e.target.value);
                }}
            >
                <option value="">Todas</option>
                <option value="Tecnología">Tecnología</option>
                <option value="Muebles">Muebles</option>
            </select>
            <select 
                value={sort} 
                onChange={(e) => {
                    setSort(e.target.value);
                }}
            >
                <option value="asc">Menor a mayor</option>
                <option value="desc">Mayor a menor</option>
            </select>
            <label>
                <input 
                    type="checkbox" 
                    checked={inStock} 
                    onChange={(e) => {
                        setInStock(e.target.checked);
                    }} 
                /> 
                Solo con stock
            </label>
            <p>{filteredProducts.length} productos encontrados</p>
            {filteredProducts.length === 0 ? (
                <p>No hay productos</p>
            ) : (
                <ul>
                    {filteredProducts.map((p) => {
                        return (
                            <li key={p.id}>
                                {p.name} - {p.category} - {p.price} - Stock: {p.stock}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}

