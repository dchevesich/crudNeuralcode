# Sistema de Pedidos para Restaurante

Sistema básico de gestión de productos y pedidos para restaurante desarrollado con Node.js, PostgreSQL y React.

## Tecnologías Utilizadas

- **Backend:** Node.js con Express.js
- **Base de Datos:** PostgreSQL
- **Frontend:** React (Vite)
- **Consultas:** SQL puro (sin ORM)

## Requisitos Previos

- Node.js (v16 o superior)
- PostgreSQL
- npm

## Configuración e Instalación

### 1. Configurar Base de Datos

Crear base de datos en PostgreSQL y las siguientes tablas:

```sql
-- Tabla productos
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla clientes
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla pedidos
CREATE TABLE pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES clientes(id),
    total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla pedido_productos
CREATE TABLE pedido_productos (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER REFERENCES pedidos(id),
    producto_id INTEGER REFERENCES productos(id),
    cantidad INTEGER NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL
);
```

### 2. Configurar Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_de_tu_base_de_datos
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
PORT=3000
```

### 3. Instalar Dependencias del Backend

```bash
npm install
```

### 4. Instalar Dependencias del Frontend

```bash
cd frontend
npm install
cd ..
```

## Ejecución del Proyecto

### Ejecutar Backend (Terminal 1)

```bash
node src/server.js
```

El servidor estará disponible en: http://localhost:3000

### Ejecutar Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

La aplicación React estará disponible en: http://localhost:5173

## 📡 Endpoints de la API

### Productos

#### Listar productos disponibles

```http
GET /api/products
```

**Respuesta:** Array de productos con stock > 0

#### Crear producto

```http
POST /api/products
Content-Type: application/json

{
    "nombre": "Pizza Margarita",
    "precio": 12000,
    "stock": 10
}
```

#### Actualizar producto

```http
PUT /api/products/:id
Content-Type: application/json

{
    "nombre": "Pizza Margarita Familiar",
    "precio": 15000,
    "stock": 8
}
```

#### Eliminar producto

```http
DELETE /api/products/:id
```

### Pedidos

#### Crear pedido

```http
POST /api/pedidos
Content-Type: application/json

{
    "cliente": "Juan Pérez",
    "productos": [
        { "id": 1, "cantidad": 2 },
        { "id": 3, "cantidad": 1 }
    ]
}
```

#### Obtener detalle de pedido

```http
GET /api/pedidos/:id
```

**Respuesta:** Detalle completo con cliente, productos, subtotales y total

#### Listar todos los pedidos

```http
GET /api/pedidos
```

## Frontend React

La aplicación React incluye:

- **Vista de productos:** Lista productos disponibles con botón refrescar
- **Navegación simple:** Botones para cambiar entre vistas
- **Conexión con API:** Consume endpoints del backend
- **Responsive básico:** Interfaz funcional y clara

## Estructura del Proyecto

```
├── src/
│   ├── config/
│   │   └── database.js          # Configuración PostgreSQL
│   ├── controllers/
│   │   ├── productController.js # Controladores de productos
│   │   └── pedidoController.js  # Controladores de pedidos
│   ├── services/
│   │   ├── productService.js    # Lógica de negocio productos
│   │   └── pedidoService.js     # Lógica de negocio pedidos
│   ├── routes/
│   │   ├── productRoutes.js     # Rutas de productos
│   │   └── pedidoRoutes.js      # Rutas de pedidos
│   └── server.js                # Servidor principal
├── frontend/
│   └── src/
│       └── App.jsx              # Componente principal React
├── .env                         # Variables de entorno
├── package.json
└── README.md
```

## 🔧 Pruebas con Postman

Se recomienda usar Postman para probar todos los endpoints. El servidor incluye CORS habilitado para desarrollo.

---

**Desarrollado por:** Danko Chevesich  
**Fecha:** Septiembre 2025  
**Desafío:** Neural Code AI
