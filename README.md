# App Finanzas 💰

Una aplicación moderna de gestión financiera personal desarrollada con React, Tailwind CSS y Recharts.

## Características

### 🏠 Home
- Balance total con resumen de ingresos y gastos
- Lista de las últimas 5 transacciones
- Botón flotante para agregar gastos/ingresos rápidamente
- Visualización de transacciones con códigos de color

### 🔍 Buscador
- Búsqueda en tiempo real
- Filtrado por nombre, categoría o monto
- Contador de resultados
- Interfaz intuitiva

### 📊 Análisis
- Gráfico circular de gastos por categoría (mes actual)
- Selector de mes con navegación
- Resumen mensual con estadísticas
- Comparación con mes anterior
- Categoría con mayor gasto
- Promedio de gasto diario

### 💰 Presupuestos
- Creación de límites mensuales por categoría
- Barras de progreso con código de color:
  - Verde: < 70% usado
  - Amarillo: 70-90% usado
  - Rojo: > 90% usado
- Alertas cuando te acercas al límite
- Visualización de disponible/excedido

## Tecnologías

- **React** - Framework de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **Recharts** - Librería de gráficos
- **Context API** - Gestión de estado
- **localStorage** - Persistencia de datos

## Instalación y Ejecución

```bash
# Navegar al directorio
cd app-finanzas

# Instalar dependencias (ya instaladas)
npm install

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build
```

La aplicación estará disponible en: **http://localhost:5173/**

## Uso

1. **Agregar Transacciones**: Usa el botón flotante "+" en la página Home
2. **Buscar**: Ve a la pestaña de búsqueda y filtra tus transacciones
3. **Ver Análisis**: Revisa tus gastos por categoría en la pestaña Análisis
4. **Crear Presupuestos**: Define límites mensuales en la pestaña Presupuestos

## Estructura del Proyecto

```
src/
├── components/
│   ├── layout/          # Navegación y layout
│   ├── home/            # Componentes de Home
│   ├── search/          # Componentes de Búsqueda
│   ├── analysis/        # Componentes de Análisis
│   ├── budgets/         # Componentes de Presupuestos
│   └── modals/          # Modales (agregar transacción/presupuesto)
├── context/             # Context API
├── hooks/               # Custom hooks
├── utils/               # Utilidades y helpers
├── pages/               # Páginas principales
└── App.jsx              # Componente raíz
```

## Datos de Ejemplo

La aplicación incluye datos de ejemplo para demostración. Si deseas reiniciar los datos:

1. Abre las DevTools del navegador
2. Ve a Application > Local Storage
3. Elimina la entrada `financeData`
4. Recarga la página

## Características Técnicas

- **Responsive Design**: Optimizado para móvil y desktop
- **Persistencia**: Los datos se guardan automáticamente en localStorage
- **Navegación**: Bottom navigation bar para fácil acceso en móvil
- **Validación**: Formularios con validación completa
- **Estados vacíos**: Mensajes informativos cuando no hay datos

## Categorías Predefinidas

### Gastos
- 🍔 Comida
- 🚗 Transporte
- 🛍️ Compras
- 🎮 Entretenimiento
- 📄 Facturas
- ⚕️ Salud
- 📚 Educación
- 💸 Otros Gastos

### Ingresos
- 💼 Salario
- 💻 Freelance
- 📈 Inversiones
- 🎁 Regalos
- 💰 Otros Ingresos

## Próximas Mejoras

- Edición y eliminación de transacciones
- Categorías personalizables
- Exportación de datos (CSV/JSON)
- Modo oscuro
- Transacciones recurrentes
- Múltiples cuentas
- Gráficos de tendencias

---

Desarrollado con ❤️ usando React, Tailwind CSS y Recharts
