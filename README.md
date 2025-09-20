# 🏛️ CRUD TGR Material - Tesorería General de la República

<div align="center">
  <img src="https://github.com/user-attachments/assets/ee1a9c38-dedb-4b5e-ac4d-c7bbade1aaf5" alt="TGR Login Interface" width="400">
  
  <p><em>Sistema de gestión de usuarios para la Tesorería General de la República</em></p>
</div>

## 📋 Descripción del Proyecto

Este es un **proyecto demo** desarrollado para la **Tesorería General de la República (TGR)** que implementa un sistema CRUD (Create, Read, Update, Delete) con autenticación de usuarios utilizando tecnologías modernas de desarrollo web.

### 🎯 Características Principales

- ✅ **Autenticación Segura** con AWS Cognito
- ✅ **Interfaz Moderna** con Angular Material Design
- ✅ **Responsive Design** adaptable a dispositivos móviles
- ✅ **Operaciones CRUD** completas
- ✅ **Arquitectura Standalone** de Angular 16
- ✅ **TypeScript** con tipado estricto
- ✅ **Integración con AWS** (Cognito + API Gateway)

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Angular | 16.2.0 | Framework principal |
| Angular Material | 16.2.2 | Componentes UI |
| TypeScript | 5.1.3 | Lenguaje de programación |
| AWS Amplify | 5.3.10 | Integración con AWS |
| SweetAlert2 | 11.7.27 | Alertas y notificaciones |
| SCSS | - | Estilos avanzados |

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 18.x o superior)
- npm (incluido con Node.js)
- Angular CLI 16.2.0

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd CrudTgrMaterial
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   
   Copia el archivo de ejemplo y configura tus credenciales:
   ```bash
   cp src/environments/environment.example.ts src/environments/environment.development.ts
   ```
   
   Edita `environment.development.ts` y `environment.ts` con tus credenciales de AWS:
   ```typescript
   export const environment = {
     cognito: {
       userPoolId: 'tu-user-pool-id',
       userPoolWebClientId: 'tu-client-id',
     },
     apiAws: {
       api: 'tu-api-gateway-url'
     },
   };
   ```

4. **Ejecutar el servidor de desarrollo**
   ```bash
   npm start
   ```
   
   La aplicación estará disponible en `http://localhost:4200/`

## 🏗️ Estructura del Proyecto

```
src/
├── app/
│   ├── components/          # Componentes reutilizables
│   │   ├── intro/          # Componente de introducción
│   │   ├── navbar/         # Barra de navegación
│   │   └── user-navbar/    # Navegación de usuario
│   ├── guards/             # Guards de autenticación
│   ├── interfaces/         # Interfaces TypeScript
│   ├── pages/              # Páginas principales
│   │   ├── show/          # Vista principal
│   │   ├── sing-in/       # Inicio de sesión
│   │   └── sing-up/       # Registro de usuario
│   └── services/          # Servicios
│       ├── cognito.service.ts  # Servicio de autenticación
│       └── crud.service.ts     # Servicio CRUD
├── environments/          # Configuraciones de entorno
└── assets/               # Recursos estáticos
```

## 🔐 Configuración de AWS

### AWS Cognito
Este proyecto utiliza AWS Cognito para la autenticación de usuarios. Necesitarás:

- **User Pool ID**: Identificador del pool de usuarios
- **Client ID**: ID de la aplicación cliente
- **Región**: us-east-2 (configurada por defecto)

### API Gateway
La aplicación se conecta a una API REST en AWS API Gateway para las operaciones CRUD.

## 📱 Funcionalidades

### 🔑 Autenticación
- Registro de nuevos usuarios
- Inicio de sesión
- Recuperación de contraseña
- Cierre de sesión seguro
- Verificación de email

### 👥 Gestión de Usuarios
- Listado de personas
- Creación de registros
- Actualización de información
- Eliminación de registros
- Filtros y búsqueda

## 🎨 Interfaz de Usuario

La aplicación cuenta con una interfaz moderna y profesional que incluye:

- **Tema Material Design** con colores institucionales de la TGR
- **Navegación intuitiva** con menús responsive
- **Formularios validados** con feedback visual
- **Alertas informativas** con SweetAlert2
- **Loading states** para mejor experiencia de usuario

## 📋 Comandos Disponibles

```bash
# Desarrollo
npm start                 # Servidor de desarrollo
npm run build            # Build de producción
npm run watch            # Build en modo watch
npm test                 # Ejecutar pruebas unitarias

# Angular CLI
ng generate component nombre    # Generar componente
ng generate service nombre      # Generar servicio
ng build --prod                # Build optimizado
```

## 🔒 Seguridad

- **Autenticación JWT** mediante AWS Cognito
- **Guards de ruta** para proteger páginas privadas
- **Validación de formularios** en frontend y backend
- **HTTPS** en todas las comunicaciones
- **Variables de entorno** para credenciales sensibles

## 🚧 Estado del Proyecto

Este es un **proyecto demo** desarrollado con fines educativos y de demostración para la Tesorería General de la República. 

### ⚠️ Importante
- Las credenciales de AWS deben configurarse antes del despliegue
- Este proyecto no debe utilizarse en producción sin las debidas medidas de seguridad
- Es necesario configurar las variables de entorno según tu infraestructura AWS

## 👨‍💻 Contribución

Este es un proyecto demo, pero si deseas contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es un demo desarrollado para fines educativos y de demostración.

## 📞 Contacto

Para consultas sobre este proyecto demo de la TGR, puedes contactar al equipo de desarrollo.

---

<div align="center">
  <p><strong>🏛️ Tesorería General de la República - Sistema Demo</strong></p>
  <p><em>Desarrollado con Angular 16 + AWS + Material Design</em></p>
</div>