# 🎬 Tarjetas Interactivas — Actividad 1 React

## Tema elegido
Películas clásicas del cine.

## Cómo ejecutar

```bash
# 1. Instalar dependencias (solo la primera vez)
npm install

# 2. Iniciar el servidor de desarrollo
npm run dev
```

Luego abre tu navegador en: **http://localhost:5173**

## Estructura del proyecto
```
src/
├── App.jsx       ← componente raíz, array de datos, búsqueda y contador
├── Card.jsx      ← componente reutilizable para cada tarjeta
└── App.css       ← todos los estilos
```

## Funcionalidades
- ✅ Componente `Card` reutilizable
- ✅ Props: `nombre`, `imagen`, `descripcion`
- ✅ Botón "Me gusta" con `useState`
- ✅ Array + `.map()` para renderizar tarjetas
- ✅ **Extra:** Contador de likes en el header
- ✅ **Extra:** Buscador por nombre de película
