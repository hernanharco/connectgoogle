# ConnectGoogle

Módulo de autenticación con Google OAuth construido con Svelte 5 y TypeScript, siguiendo el principio de responsabilidad única (SRP).

## 📋 Descripción

ConnectGoogle es un componente frontend minimalista que proporciona autenticación segura con Google a través de OAuth. Implementa un flujo de popup centrado con comunicación segura mediante `postMessage`.

## 🏗️ Estructura del Proyecto

```
connectgoogle/
├── frontend/
│   └── src/
│       └── components/
│           └── auth/
│               └── google/
│                   ├── GoogleButton.svelte    # Componente UI del botón
│                   └── popup-manager.ts        # Lógica de gestión del popup
├── .windsurf/
│   └── frontend.md                    # Documentación técnica
└── README.md                          # Este archivo
```

## 🚀 Características

- **Autenticación OAuth**: Integración completa con Google OAuth
- **Popup Centrado**: Ventana modal de 500x600px centrada en pantalla
- **Comunicación Segura**: Validación de orígenes mediante `postMessage`
- **Manejo de Errores**: Gestión robusta de cancelaciones y fallos
- **TypeScript**: Tipado completo para mayor seguridad
- **Svelte 5 Runes**: Uso de `$props()` para manejo de propiedades

## 🔧 Componentes

### GoogleButton.svelte
- **Propósito**: Botón de autenticación con interfaz estilizada
- **Funcionalidad**: Maneja eventos de click y ejecuta callbacks
- **Estilo**: Diseño Google-like con hover effects

### popup-manager.ts
- **Propósito**: Gestión de ventana popup y comunicación OAuth
- **Seguridad**: Lista blanca de orígenes permitidos
- **UX**: Detección automática de cierre de ventana

## 🔒 Seguridad

- Validación de orígenes en mensajes `postMessage`
- Orígenes configurados: `localhost:4321` (desarrollo) y `https://auth.tu-dominio.com` (producción)
- Limpieza automática de event listeners
- Manejo seguro de errores y cancelaciones

## 📦 Stack Tecnológico

- **Frontend**: Svelte 5 con Runes
- **Lenguaje**: TypeScript
- **Arquitectura**: SRP (Single Responsibility Principle)
- **Estilos**: CSS nativo con scoped styles

## 🚀 Uso

```typescript
import GoogleButton from './components/auth/google/GoogleButton.svelte';

// En tu componente padre
<GoogleButton 
    onLoginSuccess={(userData) => console.log('Usuario:', userData)}
    onLoginError={(error) => console.error('Error:', error)}
/>
```

## 🔧 Configuración

Para producción, actualiza los orígenes permitidos en `popup-manager.ts`:

```typescript
const ALLOWED_AUTH_ORIGINS = [
  "https://tu-dominio.com", // Tu dominio de producción
  "https://auth.tu-dominio.com" // Tu servidor de autenticación
];
```

## 📝 Estado Actual

El proyecto está en estado funcional como módulo de autenticación. Es un componente autocontenido que puede integrarse fácilmente en aplicaciones más grandes siguiendo los principios de SRP.
