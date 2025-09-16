import { Trash2, Edit3, Save, X } from 'lucide-react'

export default function ProductList({ productos, editandoProducto, setEditandoProducto, actualizarProducto, eliminarProducto }) {
  const handleEditStart = (producto) => {
    setEditandoProducto(producto.id)
  }

  const handleEditSave = (producto) => {
    actualizarProducto(producto.id, producto)
  }

  const handleEditCancel = () => {
    setEditandoProducto(null)
  }

  if (productos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No hay productos disponibles</p>
        <p className="text-gray-400 text-sm mt-2">
          Agrega tu primer producto usando el formulario de arriba
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {productos.map(producto => (
        <div key={producto.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200">
          <div className="p-6">
            {editandoProducto === producto.id ? (
              // Edit Mode
              <div className="space-y-4">
                <input
                  type="text"
                  defaultValue={producto.nombre}
                  onBlur={e => producto.nombre = e.target.value}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="number"
                  step="0.01"
                  defaultValue={producto.precio}
                  onBlur={e => producto.precio = e.target.value}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <input
                  type="number"
                  defaultValue={producto.stock}
                  onBlur={e => producto.stock = e.target.value}
                  className="w-full bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <div className="flex gap-2">
                  <button 
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                    onClick={() => handleEditSave(producto)}
                  >
                    <Save className="h-4 w-4" />
                    Guardar
                  </button>
                  <button 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                    onClick={handleEditCancel}
                  >
                    <X className="h-4 w-4" />
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              // View Mode
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900">{producto.nombre}</h3>
                  <p className="text-sm text-gray-500">ID: {producto.id}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Precio:</span>
                    <span className="font-medium text-gray-900">${producto.precio}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Stock:</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      producto.stock > 10 
                        ? 'bg-green-100 text-green-800' 
                        : producto.stock > 0 
                          ? 'bg-yellow-100 text-yellow-800' 
                          : 'bg-red-100 text-red-800'
                    }`}> 
                      {producto.stock} unidades
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button 
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                    onClick={() => handleEditStart(producto)}
                  >
                    <Edit3 className="h-4 w-4" />
                    Editar
                  </button>
                  <button 
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1"
                    onClick={() => eliminarProducto(producto.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                    Eliminar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}