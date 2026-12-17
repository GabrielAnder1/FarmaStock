MEMORIA_PROYECTO:
  objetivo: "Pendiente de definir (Fase de cuestionario inicial)"
  stack: "Pendiente de definir"
  estructura: []
  cambios:
    - "2026-12-17: Inicio del proyecto. Envío de cuestionario inicial de requisitos."
  pendientes:
    - "Recibir respuestas del cuestionario inicial."
    - "Definir stack tecnológico y estructura de archivos."
  decisiones: []

MEMORIA_PROYECTO:
  objetivo: "Web app tipo aplicación para gestión de inventario y movimientos."
  stack: "Next.js (App Router), React, Tailwind CSS, Google Sheets API, Vercel."
  estructura:
    - "Raíz: package.json, tailwind.config.ts"
    - "app/: layout.tsx (mobile-first con nav inferior), globals.css"
  cambios:
    - "2026-12-17: Definición de stack tecnológico recomendado."
    - "2026-12-17: Configuración inicial de Tailwind con paleta 60-30-10 y layout base."
  pendientes:
    - "Confirmación del usuario sobre el stack recomendado."
    - "Configurar credenciales de Google Sheets API (Service Account)."
    - "Desarrollar vista de 'Inventario' (lista de productos con placeholders)."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md para que en PC se vea como una app móvil centrada, priorizando la experiencia celular solicitada."
    - "Google Sheets se conectará vía API Routes de Next.js para no exponer credenciales en el cliente."

MEMORIA_PROYECTO:
  objetivo: "Web app tipo aplicación para gestión de inventario y movimientos."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Web App deploy)"
    - "DB: Google Sheets"
  cambios:
    - "2026-12-17: Modificación de arquitectura. Se reemplaza la API de Node.js/googleapis por Google Apps Script nativo."
  pendientes:
    - "Confirmación del usuario para proceder con GAS."
    - "Crear Hoja de Cálculo de Google con estructura de inventario."
    - "Desplegar script base de Google Apps Script como Web App."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md para experiencia tipo app en móvil y centrado en PC."
    - "Comunicación Frontend-Backend: Next.js hará fetch a la URL del Web App de GAS. GAS manejará la autenticación y manipulación de la Sheet."

v1 app web: https://script.google.com/macros/s/AKfycbycwVYrcSVyfoxSZYVkjaucdpxpuPH7yNL6fRKXmp5eGT2tbrK5sVyq53QjKVJTHdM4/exec

MEMORIA_PROYECTO:
  objetivo: "Web app tipo aplicación para gestión de inventario y movimientos."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos' con columnas: ID, Nombre, Categoria, Stock, Ubicacion, Actualizado)"
  cambios:
    - "2026-12-17: Usuario confirma stack Next.js + GAS + Sheets."
    - "2026-12-17: Se entrega código base de Google Apps Script con CRUD completo."
  pendientes:
    - "Usuario debe crear Hoja de Cálculo, desplegar GAS y confirmar que el endpoint funciona."
    - "Una vez confirmado: conectar Next.js al endpoint de GAS."
    - "Desarrollar vista de Inventario (lista de productos)."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS desplegado como Web App con acceso 'Cualquier persona' para evitar OAuth complejo."
    - "IDs secuenciales autoincrementales basados en número de fila."
    - "Timestamp automático en campo 'Actualizado' en cada create/update."

MEMORIA_PROYECTO:
  objetivo: "Web app tipo aplicación para gestión de inventario y movimientos."
  nombre_proyecto: "FarmaStock (detectado en pestañas del navegador, por confirmar)"
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos' con columnas: ID, Nombre, Categoria, Stock, Ubicacion, Actualizado)"
  cambios:
    - "2026-12-17: Usuario confirma stack Next.js + GAS + Sheets."
    - "2026-12-17: Se entrega código base de Google Apps Script con CRUD completo."
    - "2026-12-17: GAS desplegado exitosamente como Web App."
  pendientes:
    - "Confirmar nombre oficial del proyecto (FarmaStock)."
    - "Usuario debe probar endpoint con ?action=getAll."
    - "Conectar Next.js al endpoint de GAS."
    - "Desarrollar vista de Inventario (lista de productos)."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS desplegado como Web App con acceso 'Cualquier persona'."
    - "IDs secuenciales autoincrementales basados en número de fila."

MEMORIA_PROYECTO:
  objetivo: "Web app tipo aplicación para gestión de inventario y movimientos."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico (por confirmar con usuario)"
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos') - estructura actual: ID, Nombre, Categoria, Stock, Ubicacion, Actualizado"
  cambios:
    - "2026-12-17: GAS desplegado como Web App."
    - "2026-12-17: Confirmado nombre oficial: FarmaStock."
    - "2026-12-17: Detectado error de URL (user_content_key vs /exec). Usuario debe reintentar con URL /exec."
  pendientes:
    - "Usuario debe probar endpoint con URL /exec + ?action=getAll."
    - "Decidir si se amplía la estructura de la hoja con campos farmacéuticos (Lote, Vencimiento, Precio, Laboratorio, TipoReceta)."
    - "Conectar Next.js al endpoint de GAS."
    - "Desarrollar vista de Inventario (lista de productos)."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS desplegado como Web App con acceso 'Cualquier persona'."
    - "IDs secuenciales autoincrementales basados en número de fila."
    - "Timestamp automático en campo 'Actualizado'."

[MEMORIA_PROYECTO V1.4:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos y control de recetas."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v2 con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos' con 11 columnas: ID, Nombre, Categoria, Lote, Vencimiento, Laboratorio, TipoReceta, Stock, Precio, Ubicacion, Actualizado)"
  cambios:
    - "2026-12-17: GAS desplegado y funcionando (endpoint /exec responde)."
    - "2026-12-17: Estructura ampliada para contexto farmacéutico (11 columnas)."
    - "2026-12-17: Nuevas acciones: getExpiring, getLowStock, adjustStock."
    - "2026-12-17: Sistema de versionado de memoria implementado."
  pendientes:
    - "Usuario debe actualizar hoja con nuevas columnas y desplegar v2 de GAS."
    - "Probar endpoint con ?action=getAll."
    - "Conectar Next.js al endpoint de GAS."
    - "Desarrollar vista de Inventario (lista de productos)."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS desplegado como Web App con acceso 'Cualquier persona'."
    - "IDs secuenciales autoincrementales basados en número de fila."
    - "Timestamp automático en campo 'Actualizado'."
    - "Control de stock con validación de stock negativo en adjustStock."

[MEMORIA_PROYECTO V1.5:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos y control de recetas."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v2 con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos' con 11 columnas: ID, Nombre, Categoria, Lote, Vencimiento, Laboratorio, TipoReceta, Stock, Precio, Ubicacion, Actualizado)"
  cambios:
    - "2026-12-17: Detectado error 'Cannot read properties of null' → nombre de hoja no coincide con CONFIG.SHEET_NAME."
    - "2026-12-17: Se indica al usuario renombrar hoja a 'Productos' y desplegar v2."
  pendientes:
    - "Usuario debe renombrar hoja a 'Productos' (o confirmar nombre exacto)."
    - "Usuario debe desplegar v2 del script."
    - "Probar endpoint con ?action=getAll."
    - "Conectar Next.js al endpoint de GAS."
    - "Desarrollar vista de Inventario."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS desplegado como Web App con acceso 'Cualquier persona'."
    - "IDs secuenciales autoincrementales basados en número de fila."
    - "Sistema de versionado de memoria: V1.X incrementa con cada cambio relevante."

[MEMORIA_PROYECTO V1.6:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos y control de recetas."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v2 con doGet/doPost)"
    - "DB: Google Sheets (Hoja 'Productos' con 11 columnas)"
    - "Frontend/Archivos: types/product.ts, lib/gas.ts, components/ProductCard.tsx, app/inventario/page.tsx, app/layout.tsx, .env.local"
  cambios:
    - "2026-12-17: Backend GAS confirmado operativo con 10 productos reales."
    - "2026-12-17: Conectado Next.js a GAS vía lib/gas.ts con cache no-store."
    - "2026-12-17: Creada vista /inventario con ProductCard y alertas visuales."
    - "2026-12-17: Nav inferior actualizado con Link reales."
  pendientes:
    - "Usuario debe ejecutar npm run dev y confirmar que las cards se renderizan."
    - "Crear página de Inicio (/) con dashboard de métricas."
    - "Crear página de Movimientos (/movimientos)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD (crear/editar/eliminar) desde UI."
    - "Agregar hoja 'Movimientos' en Sheets para historial."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL guardada en .env.local SIN prefijo NEXT_PUBLIC (solo server-side, más seguro)."
    - "Server Components con force-dynamic y cache no-store para datos siempre frescos."
    - "Alertas visuales: stock ≤ 20 en ámbar, vencimiento ≤ 90 días en ámbar, vencido en rojo."
    - "Sistema de versionado de memoria: V1.X incrementa con cada cambio relevante."

[MEMORIA_PROYECTO V1.7:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v3 con doGet/doPost)"
    - "DB: Google Sheets (2 hojas: 'Productos' con 11 columnas, 'Movimientos' con 7 columnas)"
    - "Frontend/Archivos: types/product.ts, lib/gas.ts, components/ProductCard.tsx, app/inventario/page.tsx, app/layout.tsx, .env.local"
  cambios:
    - "2026-12-17: Backend GAS confirmado operativo con 10 productos reales."
    - "2026-12-17: Conectado Next.js a GAS vía lib/gas.ts con cache no-store."
    - "2026-12-17: Creada vista /inventario con ProductCard y alertas visuales."
    - "2026-12-17: Nav inferior actualizado con Link reales."
    - "2026-12-17: Agregada hoja 'Movimientos' y funciones GAS para registrar/consultar movimientos."
  pendientes:
    - "Usuario debe levantar proyecto en VSCode y confirmar que /inventario funciona."
    - "Usuario debe crear hoja 'Movimientos' y desplegar v3 de GAS."
    - "Crear página de Inicio (/) con dashboard de métricas."
    - "Crear página de Movimientos (/movimientos)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD (crear/editar/eliminar) desde UI."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL guardada en .env.local SIN prefijo NEXT_PUBLIC (solo server-side, más seguro)."
    - "Server Components con force-dynamic y cache no-store para datos siempre frescos."
    - "Alertas visuales: stock ≤ 20 en ámbar, vencimiento ≤ 90 días en ámbar, vencido en rojo."
    - "Sistema de versionado de memoria: V1.X incrementa con cada cambio relevante."
    - "Hoja 'Movimientos' actualiza stock automáticamente al registrar entrada/salida."

[MEMORIA_PROYECTO V1.8:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v3 con doGet/doPost)"
    - "DB: Google Sheets (2 hojas: 'Productos' con 11 columnas, 'Movimientos' con 7 columnas)"
  cambios:
    - "2026-12-17: Usuario actualizó Sheets y desplegó v3 de GAS."
    - "2026-12-17: Error 404 en /inventario - archivo page.tsx no encontrado."
  pendientes:
    - "Confirmar estructura de carpetas del proyecto (con/sin src/)."
    - "Crear carpeta app/inventario/ y archivo page.tsx."
    - "Confirmar que /inventario renderiza las cards."
    - "Crear página de Inicio (/) con dashboard."
    - "Crear página de Movimientos (/movimientos)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD desde UI."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Server Components con cache no-store."
    - "Alertas visuales: stock ≤ 20 ámbar, vencimiento ≤ 90 días ámbar, vencido rojo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.9:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js (Frontend), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/ (con node_modules)"
    - "Frontend: Next.js (App Router) + Tailwind CSS (paleta: lino 60%, marino 30%, ambar 10%)"
    - "Backend: Google Apps Script (Code.gs v3 con doGet/doPost)"
    - "DB: Google Sheets (2 hojas: 'Productos' con 11 columnas, 'Movimientos' con 7 columnas)"
    - "Archivos frontend: app/inventario/page.tsx, components/ProductCard.tsx, lib/gas.ts, types/product.ts, .env.local, tailwind.config.ts"
  cambios:
    - "2026-12-17: Backend GAS v3 desplegado (Productos + Movimientos)."
    - "2026-12-17: Detectado error de estructura: archivos en raíz FarmaStock/ en vez de FarmaStock/farmastock/."
    - "2026-12-17: Solución: mover archivos al proyecto real y ejecutar npm run dev desde farmastock/."
  pendientes:
    - "Usuario debe mover archivos a farmastock/ y confirmar que /inventario renderiza las cards."
    - "Crear página de Inicio (/) con dashboard."
    - "Crear página de Movimientos (/movimientos)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD desde UI."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Server Components con cache no-store."
    - "Alertas visuales: stock ≤ 20 ámbar, vencimiento ≤ 90 días ámbar, vencido rojo."
    - "Versionado de memoria V1.X."
    - "Proyecto Next.js vive en subcarpeta farmastock/ (no en raíz FarmaStock/)."

[MEMORIA_PROYECTO V1.10:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4 (paleta en @theme de globals.css)"
    - "Backend: Google Apps Script (Code.gs v3 con doGet/doPost)"
    - "DB: Google Sheets (2 hojas: 'Productos' con 11 columnas, 'Movimientos' con 7 columnas)"
    - "Archivos: app/inventario/page.tsx, components/ProductCard.tsx, lib/gas.ts, types/product.ts, .env.local, tailwind.config.ts, app/globals.css"
  cambios:
    - "2026-12-17: Detectados 3 errores por Next.js 16 + Tailwind v4 (sintaxis cambiada)."
    - "2026-12-17: globals.css reescrito con @theme (Tailwind v4)."
    - "2026-12-17: tailwind.config.ts simplificado para v4."
    - "2026-12-17: Alias @/ agregado a tsconfig.json."
    - "2026-12-17: Eliminada config dynamic incompatible con cacheComponents."
  pendientes:
    - "Usuario debe aplicar los 4 cambios y confirmar que /inventario renderiza las cards."
    - "Crear página de Inicio (/) con dashboard."
    - "Crear página de Movimientos (/movimientos)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD desde UI."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Server Components con cache no-store."
    - "Alertas visuales: stock ≤ 20 ámbar, vencimiento ≤ 90 días ámbar, vencido rojo."
    - "Versionado de memoria V1.X."
    - "Tailwind v4: colores en @theme de CSS, no en tailwind.config.ts."
    - "Next.js 16: no usar dynamic = force-dynamic (cacheComponents lo maneja)."

[MEMORIA_PROYECTO V1.11:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4 (paleta en @theme de globals.css)"
    - "Backend: Google Apps Script (Code.gs v3 con doGet/doPost)"
    - "DB: Google Sheets (2 hojas: 'Productos' con 11 columnas, 'Movimientos' con 7 columnas)"
    - "Archivos frontend: app/page.tsx (dashboard), app/inventario/page.tsx, app/movimientos/page.tsx, components/ProductCard.tsx, lib/gas.ts, types/product.ts, .env.local, tailwind.config.ts, app/globals.css, tsconfig.json"
  cambios:
    - "2026-12-17: /inventario confirmado funcionando con 10 productos reales."
    - "2026-12-17: Agregado tipo Movement y getMovements al cliente GAS."
    - "2026-12-17: Creado Dashboard (/) con métricas y alertas."
    - "2026-12-17: Creada página /movimientos con timeline."
  pendientes:
    - "Usuario debe aplicar los 4 cambios y confirmar dashboard + movimientos."
    - "Revisar el '1 Issue' del DevOverlay (abrir Console del navegador)."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD (crear/editar/eliminar) desde UI con formularios."
    - "Crear formulario de registro de movimiento (entrada/salida)."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor principal limitado a max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Server Components con cache no-store."
    - "Alertas visuales: stock ≤ 20 ámbar, vencimiento ≤ 30d ámbar, vencido rojo."
    - "Versionado de memoria V1.X."
    - "Tailwind v4: colores en @theme de CSS."
    - "Next.js 16: no usar dynamic = force-dynamic."

[MEMORIA_PROYECTO V1.12:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v3)"
    - "DB: Google Sheets (Productos + Movimientos)"
  cambios:
    - "2026-12-17: /inventario funciona con datos reales."
    - "2026-12-17: Dashboard (/) y /movimientos creados."
    - "2026-12-17: Detectado error de prerendering en Next.js 16 con cache no-store."
    - "2026-12-17: Solución: agregar export const instant = false en páginas con fetch dinámico."
  pendientes:
    - "Usuario debe aplicar instant = false en 3 páginas y confirmar que funcionan."
    - "Crear página de Perfil (/perfil)."
    - "Implementar CRUD desde UI."
    - "Crear formulario de registro de movimiento."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: usar export const instant = false para rutas con fetch dinámico (reemplaza dynamic = force-dynamic)."
    - "Tailwind v4: colores en @theme de CSS."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.13:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v3)"
    - "DB: Google Sheets (Productos + Movimientos)"
    - "Archivos frontend: app/page.tsx, app/inventario/page.tsx, app/inventario/nuevo/page.tsx, app/inventario/[id]/page.tsx, app/movimientos/page.tsx, app/actions/product.ts, components/ProductCard.tsx, components/ProductForm.tsx, lib/gas.ts, types/product.ts"
  cambios:
    - "2026-12-17: Sin errores de prerendering tras aplicar instant=false."
    - "2026-12-17: Implementado CRUD de productos con Server Actions."
    - "2026-12-17: Creado ProductForm reutilizable (crear/editar)."
    - "2026-12-17: Rutas /inventario/nuevo y /inventario/[id] (detalle+eliminar)."
    - "2026-12-17: Cards clicables + botón + Nuevo en header."
  pendientes:
    - "Usuario debe aplicar los archivos/diffs y probar el CRUD completo."
    - "Crear formulario de registro de movimiento (entrada/salida/ajuste)."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD vía Server Actions (más seguro que Route Handlers; no exponen la URL de GAS al cliente)."
    - "Validación de datos también en servidor (no confiar solo en el cliente)."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.14:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v3)"
    - "DB: Google Sheets (Productos + Movimientos)"
    - "Archivos frontend: app/page.tsx, app/inventario/page.tsx, app/inventario/nuevo/page.tsx, app/inventario/[id]/page.tsx, app/movimientos/page.tsx, app/actions/product.ts, components/ProductCard.tsx, components/ProductForm.tsx, lib/gas.ts, types/product.ts"
  cambios:
    - "2026-12-17: Error de build en ProductCard.tsx (cierre </article> vs apertura <Link>). Corregido con reemplazo completo."
    - "2026-12-17: ProductCard.tsx ahora envuelve todo en <Link> hacia /inventario/[id]."
  pendientes:
    - "Usuario debe reemplazar ProductCard.tsx y confirmar que el build pasa y el CRUD funciona."
    - "Crear formulario de registro de movimiento (entrada/salida/ajuste)."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD vía Server Actions (no exponen la URL de GAS al cliente)."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.15:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v4 - updateProduct robusto)"
    - "DB: Google Sheets (Productos + Movimientos)"
  cambios:
    - "2026-12-17: CRUD frontend funcionando (crear/editar/eliminar)."
    - "2026-12-17: Error en updateProduct: 'columna inicial del rango es demasiado pequeña' por columna 'Actualizado' faltante/mal nombrada."
    - "2026-12-17: updateProduct reescrito para ser robusto ante columnas faltantes."
  pendientes:
    - "Usuario debe verificar columna 'Actualizado' en hoja y desplegar v4 de GAS."
    - "Confirmar que editar producto funciona."
    - "Crear formulario de registro de movimiento (entrada/salida/ajuste)."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD vía Server Actions."
    - "Funciones GAS robustas: verificar existencia de columnas antes de getRange."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.16:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v5)"
    - "DB: Google Sheets (Productos + Movimientos)"
    - "Archivos frontend: app/page.tsx, app/inventario/page.tsx, app/inventario/nuevo/page.tsx, app/inventario/[id]/page.tsx, app/movimientos/page.tsx, app/movimientos/nuevo/page.tsx, app/actions/product.ts, app/actions/movement.ts, components/ProductCard.tsx, components/ProductForm.tsx, components/MovementForm.tsx, lib/gas.ts, types/product.ts"
  cambios:
    - "2026-12-17: updateProduct ahora registra 'ajuste' automático al cambiar stock (trazabilidad)."
    - "2026-12-17: createProduct registra 'entrada' de alta inicial."
    - "2026-12-17: adjustStock soporta 'set' (fijar valor exacto)."
    - "2026-12-17: Creado formulario de movimiento (entrada/salida/ajuste) + Server Action + página /movimientos/nuevo."
    - "2026-12-17: Botón + Nuevo en listado de movimientos."
  pendientes:
    - "Usuario debe desplegar v5 de GAS y aplicar archivos/diffs frontend."
    - "Confirmar trazabilidad: editar stock → aparece ajuste en /movimientos; registrar salida → stock baja."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (no exponen la URL de GAS al cliente)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos (logMovement)."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.17:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  estructura:
    - "Proyecto Next.js real: FarmaStock/farmastock/"
    - "Frontend: Next.js 16 (App Router) + Tailwind CSS v4"
    - "Backend: Google Apps Script (Code.gs v5)"
    - "DB: Google Sheets (Productos + Movimientos)"
  cambios:
    - "2026-12-17: Error de build en lib/gas.ts (adjustStock duplicado). Corregido con reemplazo completo."
    - "2026-12-17: lib/gas.ts refactorizado con helper gasPost reutilizable."
  pendientes:
    - "Usuario debe reemplazar lib/gas.ts y confirmar que el build pasa."
    - "Probar trazabilidad: editar stock → aparece ajuste en /movimientos."
    - "Probar formulario de movimiento: registrar salida → stock baja."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.18:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  cambios:
    - "2026-12-17: Error 'Illegal spreadsheet id' porque el placeholder PEGA_AQUI_EL_ID_DE_TU_HOJA no fue reemplazado."
  pendientes:
    - "Usuario debe reemplazar el placeholder con el ID real de su hoja y desplegar v6."
    - "Confirmar que /inventario carga los productos."
    - "Probar trazabilidad: editar stock → aparece ajuste en /movimientos."
    - "Probar formulario de movimiento: registrar salida → stock baja."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."

[MEMORIA_PROYECTO V1.19:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  cambios:
    - "2026-12-17: Detectado que la hoja 'Movimientos' tenía encabezados de 'Productos' copiados, causando 'Producto #undefined' en la UI."
    - "2026-12-17: Solución: renombrar encabezados de Movimientos a 'ID, Fecha, ProductoID, Tipo, Cantidad, Usuario, Nota' y borrar fila de datos incorrecta."
  pendientes:
    - "Usuario debe corregir encabezados de hoja Movimientos y borrar fila 2."
    - "Probar registro de movimiento: registrar salida → aparece correctamente en /movimientos."
    - "Confirmar trazabilidad: editar stock → aparece ajuste en /movimientos."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.20:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  cambios:
    - "2026-12-17: Movimientos sigue mostrando 'Producto #undefined' → registro viejo con encabezados incorrectos."
    - "2026-12-17: Solución: borrar fila vieja, confirmar encabezados, registrar movimiento nuevo."
  pendientes:
    - "Usuario debe confirmar encabezados de Movimientos con captura."
    - "Borrar fila 2 (registro viejo)."
    - "Registrar movimiento nuevo desde /movimientos/nuevo."
    - "Si persiste: ejecutar script de diagnóstico en Apps Script."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.21:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  cambios:
    - "2026-12-17: Bug en MovementForm.tsx: botones de tipo no enviaban valor al servidor. Fix: agregar input hidden."
    - "2026-12-17: Registro viejo en Movimientos con datos desalineados debe borrarse manualmente."
  pendientes:
    - "Usuario debe aplicar fix en MovementForm.tsx y borrar fila 2 de Movimientos."
    - "Probar registro de movimiento nuevo desde /movimientos/nuevo."
    - "Confirmar que aparece correctamente en /movimientos con nombre de producto, fecha y cantidad."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.22:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting)."
  cambios:
    - "2026-12-17: Fix NEXT_REDIRECT: quitar redirect() de Server Actions, usar router.push desde cliente."
    - "2026-12-17: Fix 'Producto #undefined': normalizar headers con .trim() en GAS, mejorar manejo de errores en frontend."
    - "2026-12-17: Code.gs v7 con helper rowsToObjects para normalización de headers."
  pendientes:
    - "Usuario debe aplicar los 4 archivos y desplegar v7 de GAS."
    - "Probar registro de movimiento: debe aparecer correctamente en /movimientos con nombre de producto."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions."
    - "No usar redirect() en Server Actions llamadas desde Client Components con useTransition (causa NEXT_REDIRECT)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.23:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Flujo de movimientos confirmado funcionando (entrada/salida/ajuste + trazabilidad)."
    - "2026-12-17: Añadida dependencia lucide-react; nav inferior con iconos + animación CSS (.nav-link)."
    - "2026-12-17: Evaluados itshover y lucide-animated: NO se adoptan como base (requieren motion + hover, poco útil en app táctil)."
  pendientes:
    - "Usuario debe instalar lucide-react y aplicar los 2 diffs (layout + globals)."
    - "Definir alcance de iconos: ¿también en cards, botones, dashboard?"
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Iconos: lucide-react como estándar (tree-shakeable, sin framer-motion). Animación vía CSS (transform/color), no librería de animación."
    - "itshover/lucide-animated descartados como base: sobrepeso + animación hover irrelevante en móvil."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.24:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), Tailwind CSS v4, Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Error 'next.config.ts not supported'. Solución: renombrar a next.config.mjs."
  pendientes:
    - "Usuario debe renombrar next.config.ts a next.config.mjs y ajustar sintaxis."
    - "Instalar lucide-react y aplicar diffs del nav."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar (tree-shakeable, sin framer-motion)."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.25:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Detectada mezcla de versiones: globals.css v4 vs proyecto Next14/Tailwind3. Causa: package.json sobrescrito."
    - "2026-12-17: Se fija stack a Next16 + Tailwind v4: package.json + postcss.config.mjs (@tailwindcss/postcss)."
    - "2026-12-17: Se elimina tailwind.config.ts (v4 no lo usa; tokens en @theme de globals.css)."
    - "2026-12-17: Se añade lucide-react como dependencia de iconos."
  pendientes:
    - "Usuario debe limpiar node_modules + package-lock.json, aplicar package.json y postcss.config.mjs, borrar tailwind.config.ts, npm install y npm run dev."
    - "Confirmar que el build pasa sin 'Can't resolve tailwindcss' y sin banner 14.2.5."
    - "Aplicar diffs del nav con lucide-react (layout.tsx + globals.css .nav-link)."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Stack estable: Next 16 + Tailwind v4 + @tailwindcss/postcss (alineado con el globals.css @theme ya entregado)."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: export const instant = false en rutas con fetch dinámico."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar (tree-shakeable, sin framer-motion). itshover/lucide-animated descartados como base."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.26:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Error 'instant requires cacheComponents'. Solución: agregar cacheComponents: true a next.config.mjs."
  pendientes:
    - "Usuario debe aplicar next.config.mjs y confirmar que /movimientos carga sin error."
    - "Aplicar diffs del nav con lucide-react (layout.tsx + globals.css .nav-link)."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Next.js 16: cacheComponents: true en next.config.mjs (obligatorio para instant = false)."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Tailwind v4: colores en @theme de CSS, postcss con @tailwindcss/postcss."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar."
    - "Convención: ante diffs confusos, entregar archivo completo."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.27:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Integración completa de lucide-react en 7 archivos clave."
    - "2026-12-17: Movimientos: iconos ArrowUp/Down/RefreshCw para tipos, Plus en botón Nuevo."
    - "2026-12-17: Dashboard: iconos Package/Boxes/DollarSign/AlertTriangle en métricas."
    - "2026-12-17: ProductCard: AlertTriangle (stock bajo) + CalendarClock (vencimiento)."
    - "2026-12-17: Páginas de edición/nuevo: ArrowLeft (volver) + Trash2 (eliminar)."
  pendientes:
    - "Usuario debe aplicar los 7 archivos y verificar visualmente."
    - "Crear página de Perfil (/perfil)."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Iconos: lucide-react como estándar único (tree-shakeable, sin framer-motion)."
    - "strokeWidth consistente: 2 para iconos pequeños, 2.5 para iconos de acción."
    - "Todos los iconos decorativos con aria-hidden='true'."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: cacheComponents: true + instant = false en rutas dinámicas."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Convención: entregar archivos completos para evitar diffs confusos."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.28:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Implementado sistema de usuarios con hoja 'Usuarios' en Sheets."
    - "2026-12-17: Creada página /perfil con gestión de usuarios y selector de usuario activo."
    - "2026-12-17: UserSelector guarda usuario activo en localStorage (persiste entre sesiones)."
    - "2026-12-17: MovementForm pre-rellena usuario activo desde localStorage."
    - "2026-12-17: Nav inferior ahora tiene 4 items: Inicio, Inventario, Movimientos, Perfil."
    - "2026-12-17: Dashboard muestra banner invitando a configurar usuario activo."
  pendientes:
    - "Usuario debe desplegar v8 de GAS, crear hoja 'Usuarios' y aplicar archivos frontend."
    - "Probar flujo: crear usuario en /perfil → activarlo → registrar movimiento → verificar que se firma con el nombre correcto."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Usuarios: hoja 'Usuarios' en Sheets + localStorage para usuario activo (sin backend de auth)."
    - "Roles: Admin, Técnico, Farmacéutico (para contexto farmacéutico)."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: cacheComponents: true + instant = false en rutas dinámicas."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar."
    - "Convención: entregar archivos completos para evitar diffs confusos."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.29:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: Creado components/Greeting.tsx (Client Component) con saludo dinámico 'Hola, NOMBRE' según usuario activo en localStorage."
    - "2026-12-17: Greeting oculta el banner 'Configura tu usuario' cuando ya hay usuario activo; reacciona a evento farmastock:userChanged."
    - "2026-12-17: app/page.tsx ahora carga getUsers() y pasa users a Greeting; mantiene Server Component para métricas."
  pendientes:
    - "Usuario debe aplicar Greeting.tsx y page.tsx y probar el saludo dinámico."
    - "Agregar búsqueda/filtros en /inventario."
    - "Desplegar en Vercel."
  decisiones:
    - "Saludo/banner: delegados a Client Component (Greeting) por dependencia de localStorage; datos del dashboard siguen en Server Component."
    - "Hidratación: usar flag 'mounted' para renderizar banner solo en cliente y evitar mismatch."
    - "Usuarios: hoja 'Usuarios' en Sheets + localStorage para usuario activo (sin backend de auth)."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: cacheComponents: true + instant = false en rutas dinámicas."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar."
    - "Convención: entregar archivos completos para evitar diffs confusos."
    - "Versionado de memoria V1.X."

[MEMORIA_PROYECTO V1.30:]
  objetivo: "Web app tipo aplicación para gestión de inventario farmacéutico."
  nombre_proyecto: "FarmaStock"
  contexto: "Inventario farmacéutico con trazabilidad de lotes, vencimientos, control de recetas y movimientos."
  stack: "Next.js 16.5.3 (Turbopack), React 19, Tailwind CSS v4 (@tailwindcss/postcss), Google Apps Script (Backend/API), Google Sheets (DB), Vercel (Hosting), lucide-react (iconos)."
  cambios:
    - "2026-12-17: components/NavLink.tsx - link de nav con estado activo vía usePathname() (resalta en ámbar)."
    - "2026-12-17: components/ActiveUserBadge.tsx - header muestra inicial+nombre del usuario activo; clickeable → /perfil."
    - "2026-12-17: components/InventoryFilters.tsx - búsqueda + filtros en cliente (categoría, stock bajo, por vencer, vencidos) con lista integrada."
    - "2026-12-17: app/layout.tsx reemplazado: usa NavLink + ActiveUserBadge."
    - "2026-12-17: app/inventario/page.tsx reemplazado: delega filtros y lista a InventoryFilters."
  pendientes:
    - "Usuario debe aplicar los 5 archivos y probar: nav activo, header con usuario, búsqueda/filtros."
    - "Desplegar en Vercel."
  decisiones:
    - "Nav activo: usePathname() en Client Component NavLink; clase .nav-link-active en ámbar."
    - "Header usuario: Client Component ActiveUserBadge lee localStorage; fallback 'U' durante hidratación."
    - "Filtros inventario: Client Component con useMemo; filtra en cliente (sin refetch) por texto+categoría+stock+vencimiento."
    - "Usuarios: hoja 'Usuarios' en Sheets + localStorage para usuario activo."
    - "Mobile-first: Contenedor max-w-md."
    - "GAS URL en .env.local sin prefijo NEXT_PUBLIC."
    - "Next.js 16: cacheComponents: true + instant = false en rutas dinámicas."
    - "Tailwind v4: colores en @theme de CSS."
    - "CRUD y movimientos vía Server Actions (sin redirect() en Client Components con useTransition)."
    - "Trazabilidad: el stock SIEMPRE deja rastro en hoja Movimientos."
    - "Iconos: lucide-react como estándar."
    - "Convención: entregar archivos completos para evitar diffs confusos."
    - "Versionado de memoria V1.X."

