// Trae hooks de react y estilos CSS
import { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'
import { RefreshCw } from 'lucide-react'

function App() {
  // Estados (variables reactivas)
  const [productos, setProductos] = useState([])
  const [nuevoProducto, setNuevoProducto] = useState({
    // Formulario nuevo producto
    nombre: '',
    precio: '',
    stock: ''
  })
  // Producto que se está editando (ID)
  const [editandoProducto, setEditandoProducto] = useState(null)

  // Cargar productos al inicio desde la api del backend
  useEffect(() => {
    fetchProductos()
  }, [])

  // GET - Leer productos
  const fetchProductos = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/products')
      const data = await response.json()
      setProductos(data)
    } catch (error) {
      console.error('Error cargando productos:', error)
    }
  }

  // POST - Crear producto
  const crearProducto = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:3000/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: nuevoProducto.nombre,
          precio: parseFloat(nuevoProducto.precio),
          stock: parseInt(nuevoProducto.stock)
        })
      })
      
      if (response.ok) {
        setNuevoProducto({ nombre: '', precio: '', stock: '' })
        fetchProductos() // Refrescar lista
        alert('Producto creado exitosamente!')
      }
    } catch (error) {
      console.error('Error creando producto:', error)
    }
  }

  // PUT - Actualizar producto
  const actualizarProducto = async (id, productoActualizado) => {
    try {
      const response = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: productoActualizado.nombre,
          precio: parseFloat(productoActualizado.precio),
          stock: parseInt(productoActualizado.stock)
        })
      })
      
      if (response.ok) {
        setEditandoProducto(null)
        fetchProductos()
        alert('Producto actualizado exitosamente!')
      }
    } catch (error) {
      console.error('Error actualizando producto:', error)
    }
  }

  // DELETE - Eliminar producto
  const eliminarProducto = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        fetchProductos()
        alert('Producto eliminado exitosamente!')
      } else {
        const errorData = await response.json()
        if (response.status === 400) {
          alert(`No se puede eliminar: ${errorData.error}`)
        } else if (response.status === 404) {
          alert('Producto no encontrado')
        } else {
          alert(`Error: ${errorData.error}`)
        }
      }
    } catch (error) {
      console.error('Error eliminando producto:', error)
      alert('Error de conexión al eliminar producto')
    }
  }

  return (
    <div className="min-h-screen w-full bg-gray-900 flex flex-col">
      <Header />
      <Navbar />
      <main className="flex-1">
        <ProductForm
          nuevoProducto={nuevoProducto}
          setNuevoProducto={setNuevoProducto}
          crearProducto={crearProducto}
        />
        
        {/* Actions Bar */}
        <div className="flex justify-between items-center mb-6 mt-6">
          <h2 className="text-xl font-semibold text-white">
            Lista de Productos ({productos.length})
          </h2>
          <button 
            className="bg-gray-800 hover:bg-gray-700 text-white border border-gray-600 px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
            onClick={fetchProductos}
          >
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </button>
        </div>
        
        <ProductList
          productos={productos}
          editandoProducto={editandoProducto}
          setEditandoProducto={setEditandoProducto}
          actualizarProducto={actualizarProducto}
          eliminarProducto={eliminarProducto}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App