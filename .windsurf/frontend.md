# Resumen del Frontend

## Estructura de Carpetas
```
frontend/
└── src/
    └── components/
        └── auth/
            └── google/
                ├── GoogleButton.svelte (1.8 KB)
                └── popup-manager.ts (1.7 KB)
```

## Componentes Principales

### **GoogleButton.svelte**
- **Propósito**: Botón de autenticación con Google
- **Tecnología**: Svelte 5 con Runes (`$props()`)
- **Funcionalidad**:
  - Maneja el click del usuario para iniciar login con Google
  - Ejecuta callback `onLoginSuccess` o `onLoginError`
  - Interfaz estilizada con icono de Google
- **Estilo**: Botón blanco con borde gris, hover effect, 100% width

### **popup-manager.ts**
- **Propósito**: Gestión de ventana popup para OAuth de Google
- **Funcionalidad**:
  - Abre ventana centrada de 500x600px
  - Maneja comunicación vía `postMessage`
  - Seguridad con lista blanca de orígenes permitidos
  - Limpieza automática de event listeners
  - Detección de cierre manual del popup
- **Orígenes configurados**: localhost:4321 y auth.tu-dominio.com

## Características Técnicas
- **Stack**: Svelte 5 + TypeScript
- **Arquitectura**: SRP (Single Responsibility Principle)
- **Seguridad**: Validación de orígenes para postMessage
- **UX**: Popup centrado, manejo de cancelación de usuario
- **Integración**: Callbacks para éxito/error

## Estado Actual
El frontend es un módulo mínimo y enfocado que contiene solo la lógica de autenticación con Google, siguiendo los principios de SRP con una separación clara entre UI (`GoogleButton`) y lógica de negocio (`popup-manager`).