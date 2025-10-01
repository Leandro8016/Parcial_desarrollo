# Leandro Collantes

**Código:** 192530

## Explicación del proyecto

Este proyecto es una tienda de ropa urbana para hombre, desarrollada como actividad de modularización y buenas prácticas en desarrollo web.

### Lo realizado

- **Login:** Se implementó una pantalla de inicio de sesión con validación en JavaScript usando credenciales quemadas. Si el usuario y contraseña son correctos, se accede a la tienda; si no, se muestra un mensaje de error.
- **Menú de navegación:** Al iniciar sesión, se muestra un menú principal con opciones de Inicio, Categorías y Contacto.
- **Categorías:** Se agregaron botones para filtrar productos por Camisetas, Jeans y Chaquetas. Al seleccionar una categoría, solo se muestran los productos correspondientes y se oculta la imagen principal.
- **Imagen principal:** Se muestra una imagen de tipografía urbana en el menú principal, que se oculta al seleccionar cualquier categoría.
- **Productos:** Los productos están organizados y se muestran con estilos modernos y llamativos, usando CSS personalizado para dar una apariencia urbana.
- **Carrito:** Se implementó un carrito de compras donde se pueden agregar productos y ver el total.
- **Modularización:** El código está organizado en archivos separados para HTML, CSS y JS, siguiendo buenas prácticas de nombramiento y formato.
- **Interactividad:** Se usó JavaScript para manejar el login, el filtrado de productos por categoría y la visualización dinámica de la imagen principal.
- **Diseño:** Se aplicaron colores y estilos coherentes en toda la aplicación, orientados a ropa urbana para hombre.

Este trabajo cumple con los requisitos de la actividad, mostrando la integración de componentes, validaciones, modularización y una experiencia visual consistente.
/components # Fragmentos: header, footer, sidebar
/data # Archivo products.json
/styles # Archivos CSS
/scripts # JS principal y login
index.html # Página principal
login.html # Página de login
README.md # Documentación

```

---

## Modularización y su importancia

La modularización consiste en dividir la aplicación en partes independientes y reutilizables (fragmentos, componentes, plantillas). Esto facilita el mantenimiento, la escalabilidad y la colaboración en equipo.

---

## Fragmentos reutilizables

- **Header:** Nombre del negocio
- **Footer:** Derechos reservados
- **Sidebar:** Menú lateral con enlaces
- Se cargan dinámicamente usando JavaScript.

---

## Formulario de inicio de sesión

- Página de login con usuario y contraseña.
- Validación en JS con credenciales quemadas (solo educativo, no seguro para producción).
- Redirige a la página principal si es correcto, muestra error si no.

---

## Plantillas con `<template>`

- Definir una plantilla de producto/servicio en el HTML principal.
- Usar JS para crear al menos tres productos dinámicos basados en la plantilla.

---

## Uso de datos externos con fetch

- Archivo `products.json` en `/data` con información de productos.
- Cargar productos dinámicamente usando Fetch en JS.
- Reemplazar arrays estáticos por datos externos.

---

## Web Components personalizados

- Crear `<product-card>` como componente web.
- Recibe atributos: nombre, precio, descripción, imagen.
- Encapsula estructura y estilos con Shadow DOM.
- Usar el componente para mostrar productos.

---

## Integración general

- Login funcional con validación.
- Fragmentos cargados dinámicamente.
- Listado de productos con plantillas y datos JSON.
- Productos renderizados con `<product-card>`.
- Aplicar estilos CSS definidos por el grupo.

---

## Buenas prácticas

- Nombres consistentes: camelCase (JS), kebab-case (CSS).
- Código indentado y comentado.
- Separar responsabilidades en archivos distintos.

---

## Documentación y sustentación

- Explicar fragmentos, plantillas y Web Components.
- Describir la implementación del login.
- Detallar buenas prácticas aplicadas.
- Evidenciar colaboración en GitHub.
- Realizar sustentación de 10 minutos mostrando la app y respondiendo preguntas técnicas.

- ***

> **Nota:** El login con credenciales quemadas es solo para fines educativos y no debe usarse en aplicaciones reales.
```
