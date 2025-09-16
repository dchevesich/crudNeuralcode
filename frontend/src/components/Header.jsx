export default function Header() {
  return (
    <header className="w-full bg-gray-800 border-b border-gray-700 shadow-sm">
      <div style={{padding: '1.5rem 1rem'}}>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white" style={{marginTop: '2.5rem'}}>Sistema de Restaurante</h1>
          <p className="text-gray-300 mt-2">Gestión de productos y pedidos</p>
        </div>
      </div>
    </header>
  )
}
