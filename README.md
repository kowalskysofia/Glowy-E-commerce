# Glowy – E-commerce

Glowy es un e-commerce de productos de skincare y cuidado de la piel, desarrollado con React. Permite explorar productos, consultar sus detalles, gestionar un carrito de compras, registrarse e iniciar sesión, y realizar compras mediante Mercado Pago.
La aplicación cuenta con funcionalidades diferenciadas para clientes y administradores, permitiendo gestionar productos y usuarios desde un panel de administración.

## Tecnologías utilizadas

- **HTML5:** estructura del contenido.
- **CSS3:** estilos y adaptación a distintos dispositivos.
- **JavaScript:** lógica e interactividad de la aplicación.
- **React:** desarrollo de la interfaz mediante componentes reutilizables.
- **Vite:** herramienta de desarrollo y compilación del proyecto.
- **React Router:** navegación entre páginas de la aplicación.
- **Axios:** realización de solicitudes HTTP para comunicarse con el backend.
- **React Hook Form:** gestión y validación de formularios.
- **SweetAlert2:** visualización de alertas y mensajes de confirmación.
- **Font Awesome:** iconos utilizados en la interfaz.
- **Git y GitHub:** control de versiones y almacenamiento del código fuente.

## Funcionalidades

- Visualización de productos y categorías.
- Búsqueda y consulta de detalles de productos.
- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT.
- Gestión de roles de cliente y administrador.
- Carrito de compras con control de cantidades y stock.
- Gestión de productos favoritos.
- Panel de administración para gestionar productos y usuarios.
- Carga de imágenes de productos.
- Integración con Mercado Pago Checkout Pro.
- Visualización de los resultados del pago.

## Usuarios de prueba

Se encuentran disponibles las siguientes cuentas para probar las funcionalidades de la aplicación:

| Rol | Correo electrónico | Contraseña |
|---|---|---|
| Cliente | cliente@cliente.com | 1234 |
| Administrador | admin@admin.com | 1234 |

Estas cuentas están destinadas a la evaluación del proyecto.

## Instalación y ejecución

1. Clonar el repositorio:
```bash
git clone https://github.com/kowalskysofia/Glowy-E-commerce.git
```

2. Ingresar a la carpeta del proyecto:
```bash
cd ecommerce-frontend
```

3. Instalar las dependencias:
```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto y configurar la URL del backend:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

5. Iniciar la aplicación:
```bash
npm run dev
```

La aplicación se ejecutará en el entorno local proporcionado por Vite.

## Backend

El frontend se comunica con un backend propio desarrollado con Node.js, Express y MongoDB.
Para ejecutar la aplicación completa también es necesario tener el backend instalado y funcionando.
Repositorio del backend: [Agregar enlace al repositorio del backend]

## Pagos

La aplicación integra Mercado Pago Checkout Pro para realizar los pagos de las compras.
Una vez generada la orden, el usuario es redirigido a Mercado Pago para completar el proceso de pago. Luego puede regresar a la aplicación para consultar el resultado de la operación.

## Aplicación publicada
[Agregar enlace a la aplicación publicada cuando esté disponible]

## Autor
Desarrollado por Sofía Cabrera Kowalsky.
Proyecto integrador del curso Full Stack.