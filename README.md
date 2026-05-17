# Nacho - Montacargas & Soluciones Logísticas

Una aplicación web moderna y profesional para la visualización y cotización de montacargas (eléctricos y de combustión), diseñada con un enfoque en la experiencia de usuario y la conversión directa a través de WhatsApp.

## 🚀 Características Principales

- **Catálogo de Productos Dinámico:** Filtros por categoría (Eléctricos/Combustión).
- **Diseño Moderno:** Interfaz limpia con soporte para temas claro/oscuro (Light/Dark mode).
- **Optimizado para Conversión:** Integración directa con WhatsApp para cotizaciones instantáneas.
- **Responsive Design:** Experiencia fluida en dispositivos móviles, tablets y escritorio.
- **Rendimiento Superior:** Construido con Rsbuild para tiempos de compilación y carga ultra rápidos.

## 🛠️ Tecnologías

- **Framework:** [React 19](https://react.dev/)
- **Lenguaje:** [TypeScript](https://www.typescriptlang.org/)
- **Estilado:** [Tailwind CSS](https://tailwindcss.com/)
- **Iconografía:** [Lucide React](https://lucide.dev/)
- **Build Tool:** [Rsbuild](https://rsbuild.dev/)

## 📦 Estructura del Proyecto

```text
/
├── src/
│   ├── assets/       # Imágenes y recursos estáticos
│   ├── data/         # Definición de productos y tipos (products.ts)
│   ├── App.tsx       # Componente principal y lógica de la aplicación
│   ├── index.tsx     # Punto de entrada de React
│   └── index.css     # Estilos globales y configuraciones de Tailwind
├── tailwind.config.js # Configuración de Tailwind CSS
└── rsbuild.config.ts  # Configuración del empaquetador
```

## 🛠️ Instalación y Uso

### Requisitos Previos

- [Node.js](https://nodejs.org/) (versión 18 o superior recomendada)
- npm o yarn

### Pasos para el desarrollo

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Construir para producción:**
   ```bash
   npm run build
   ```

4. **Previsualizar la construcción de producción:**
   ```bash
   npm run preview
   ```

## 📄 Licencia

Este proyecto está bajo la licencia ISC.
