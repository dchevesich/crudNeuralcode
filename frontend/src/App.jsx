import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('productos')
  const [productos, setProductos] = useState([])

  // Cargar productos al inicio
  useEffect(() => {
    fetchProductos()
  }, [])

  const fetchProductos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/products')
      const data = await response.json()
      setProductos(data)
    } catch (error) {
      console.error('Error cargando productos:', error)
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sistema de Restaurante 🍕</h1>
        <nav>
          <button onClick={() => setCurrentView('productos')}>Ver Productos</button>
          <button onClick={() => setCurrentView('crear-pedido')}>Crear Pedido</button>
          <button onClick={() => setCurrentView('pedidos')}>Ver Pedidos</button>
        </nav>
      </header>

      <main style={{ padding: '20px' }}>
        {currentView === 'productos' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Productos Disponibles</h2>
              <button onClick={fetchProductos} style={{ padding: '8px 16px', cursor: 'pointer' }}>
                 Refrescar Productos
              </button>
            </div>
            {productos.map(producto => (
              <div key={producto.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '15px' }}>
                <h3>{producto.nombre}</h3>
                <p>Precio: ${producto.precio}</p>
                <p>Stock: {producto.stock}</p>
              </div>
            ))}
          </div>
        )}

        {currentView === 'crear-pedido' && (
          <div>
            <h2>Crear Pedido</h2>
            <p>Próximamente...</p>
          </div>
        )}

        {currentView === 'pedidos' && (
          <div>
            <h2>Ver Pedidos</h2>
            <p>Próximamente...</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App