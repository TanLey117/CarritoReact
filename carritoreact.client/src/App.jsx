import React, { useState, useEffect } from "react";

function App() {

    const [nombre, setNombre] = useState("");
    const [precio, setPrecio] = useState("");
    const [productos, setProductos] = useState([]);
    const [comprador, setComprador] = useState("");

    // Cargar datos desde SessionStorage
    useEffect(() => {
        const data = JSON.parse(sessionStorage.getItem("productos")) || [];
        const compradorGuardado = sessionStorage.getItem("comprador") || "";

        setProductos(data);
        setComprador(compradorGuardado);
    }, []);

    // Guardar en SessionStorage
    useEffect(() => {
        sessionStorage.setItem("productos", JSON.stringify(productos));
    }, [productos]);

    useEffect(() => {
        sessionStorage.setItem("comprador", comprador);
    }, [comprador]);

    // Agregar producto
    const agregarProducto = () => {
        if (nombre === "" || precio === "") {
            alert("Campos vacíos");
            return;
        }

        const nuevoProducto = {
            id: Date.now(),
            nombre,
            precio: parseFloat(precio)
        };

        setProductos([...productos, nuevoProducto]);

        setNombre("");
        setPrecio("");
    };

    // Eliminar producto
    const eliminarProducto = (id) => {
        const nuevaLista = productos.filter(p => p.id !== id);
        setProductos(nuevaLista);
    };

    // Calcular total
    const total = productos.reduce((acc, p) => acc + p.precio, 0);

    //Guardar en cada producto
    const nuevoProducto = {
        id: Date.now(),
        nombre,
        precio: parseFloat(precio),
        comprador
    };
    return (
        <div className="container mt-5">

            <h2 className="text-center mb-4">
                Carrito de Compras React
            </h2>
            <h5 className="text-center text-muted">
                Comprador: {comprador || "No definido"}
            </h5>
            {/* FORMULARIO */}
            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Nombre del comprador"
                    value={comprador}
                    onChange={(e) => setComprador(e.target.value)}
                />
            </div>
            <div className="row mb-3">
                <div className="col-md-5">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Producto"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                </div>

                <div className="col-md-4">
                    <input
                        type="number"
                        className="form-control"
                        placeholder="Precio"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                    />
                </div>

                <div className="col-md-3">
                    <button
                        className="btn btn-success w-100"
                        onClick={agregarProducto}
                    >
                        Agregar
                    </button>
                </div>
            </div>

            {/* CARD */}
            <div className="card">

                <div className="card-header">
                    Lista de productos
                </div>

                <ul className="list-group list-group-flush">

                    {productos.map((p) => (
                        <li
                            key={p.id}
                            className="list-group-item d-flex justify-content-between"
                        >
                            <span>
                                {p.nombre} - ${p.precio}
                            </span>

                            <button
                                className="btn btn-danger btn-sm"
                                onClick={() => eliminarProducto(p.id)}
                            >
                                Eliminar
                            </button>
                        </li>
                    ))}

                </ul>

                <div className="card-footer text-end">
                    Total: ${total}
                </div>

            </div>

        </div>
    );
}

export default App;