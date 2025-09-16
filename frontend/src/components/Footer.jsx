
export default function Footer() {
  return (
    <footer className="w-full bg-gray-800 border-t border-gray-700 text-center text-gray-300 py-4 fixed bottom-0 left-0 z-50">
      <span>&copy; {new Date().getFullYear()} Restaurante CRUD. Todos los derechos reservados.</span>
    </footer>
  )
}
