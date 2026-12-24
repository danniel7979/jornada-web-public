# Jornada Laboral Web

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![SCSS](https://img.shields.io/badge/SCSS-Styles-CC6699?logo=sass)
![RxJS](https://img.shields.io/badge/RxJS-Reactive-B7178C?logo=reactivex)
![Vitest](https://img.shields.io/badge/Testing-Vitest-6E9F18?logo=vitest)
![License](https://img.shields.io/badge/License-MIT-green)

## 1. Presentación del proyecto

Jornada Laboral Web es el frontend de una aplicación full stack orientada a la digitalización del registro horario y la gestión de jornadas laborales dentro de una empresa.

Desarrollado con Angular y TypeScript, proporciona una interfaz responsive que permite a administradores y trabajadores gestionar diferentes procesos relacionados con la organización laboral desde ordenadores, tabletas y dispositivos móviles.

La aplicación consume una API REST independiente desarrollada con Java y Spring Boot.

Este proyecto forma parte de mi portfolio profesional como desarrollador de software y representa la aplicación práctica de conocimientos de desarrollo frontend, backend, seguridad, bases de datos, testing y control de versiones.

## 2. Problema que resuelve

La gestión manual de jornadas laborales puede generar errores administrativos, dificultades para consultar registros históricos y problemas de organización interna.

El proyecto nace con el objetivo de centralizar diferentes procesos:

- Registro de entradas y salidas.
- Control de pausas durante la jornada.
- Gestión de trabajadores y centros de trabajo.
- Organización de horarios y turnos.
- Gestión de vacaciones, ausencias y festivos.
- Consulta de horas trabajadas.
- Generación de informes.
- Corrección de registros horarios.
- Visualización del estado de presencia de los trabajadores.

La interfaz busca facilitar estas operaciones mediante una experiencia de usuario clara, organizada y adaptada a diferentes dispositivos.

## 3. Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| Angular 21 | Framework principal |
| TypeScript 5.9 | Desarrollo tipado |
| HTML5 | Estructura semántica |
| SCSS | Estilos y diseño responsive |
| Angular Router | Navegación entre páginas |
| Angular Signals | Gestión del estado reactivo |
| RxJS | Operaciones asíncronas |
| Reactive Forms | Formularios y validaciones |
| HttpClient | Comunicación con la API REST |
| JWT | Autenticación |
| Vitest | Pruebas automatizadas |
| Angular CLI | Desarrollo y compilación |
| npm | Gestión de dependencias |
| Git y GitHub | Control de versiones |

## 4. Arquitectura general

El sistema utiliza una arquitectura cliente-servidor con frontend y backend independientes.

```text
┌─────────────────────────────┐
│          USUARIO            │
│  Ordenador / Tablet / Móvil │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│       ANGULAR 21            │
│                             │
│ Componentes y páginas       │
│ Formularios reactivos       │
│ Servicios HTTP              │
│ Signals y RxJS              │
│ Navegación                  │
└──────────────┬──────────────┘
               │
          API REST / JWT
               │
┌──────────────▼──────────────┐
│     JAVA + SPRING BOOT      │
│                             │
│ Spring Security             │
│ Lógica de negocio           │
│ Validaciones                │
│ Persistencia                │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│          MYSQL 8            │
└─────────────────────────────┘
```

La separación entre frontend y backend permite mantener responsabilidades independientes, facilitar el mantenimiento y evolucionar ambas aplicaciones de manera organizada.

## 5. Organización del frontend

La estructura del proyecto separa las páginas, los modelos de datos, los servicios y las configuraciones de entorno.

```text
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   └── services/
│   └── pages/
├── environments/
├── index.html
└── main.ts

public/
.github/
angular.json
package.json
package-lock.json
proxy.demo.conf.json
```

Entre los principales criterios de organización se encuentran:

- Separación de responsabilidades.
- Modelos TypeScript para representar los datos de la API.
- Servicios para centralizar las peticiones HTTP.
- Componentes organizados por funcionalidades.
- Configuración independiente para cada entorno.
- Gestión reactiva del estado de la interfaz.
- Validación de formularios antes de enviar peticiones al servidor.

## 6. Funcionalidades de administración

El perfil de administrador dispone de herramientas para gestionar la organización laboral.

### Gestión de trabajadores

- Creación y consulta de trabajadores.
- Activación y desactivación de cuentas.
- Asignación de centros de trabajo.
- Consulta de presencia.
- Gestión de contratos laborales.

### Organización de jornadas

- Configuración de horarios semanales.
- Programación y eliminación de turnos.
- Gestión de pausas programadas.
- Consulta de jornadas registradas.
- Correcciones administrativas.
- Consulta de balances horarios.

### Vacaciones, ausencias y festivos

- Gestión de solicitudes.
- Aprobación y rechazo de vacaciones y ausencias.
- Configuración de festivos.
- Compensación económica o mediante descanso por trabajo en festivo.

### Informes

- Consulta de información laboral.
- Exportación de informes CSV.
- Descarga de informes PDF.
- Consulta de registros individuales de trabajadores.

## 7. Funcionalidades del trabajador

El perfil de trabajador dispone de una interfaz orientada a la gestión de su propia jornada laboral.

- Registro de entrada y salida.
- Inicio y finalización de pausas.
- Consulta del estado actual de la jornada.
- Historial de jornadas registradas.
- Consulta del horario efectivo.
- Consulta de turnos programados.
- Resumen semanal.
- Consulta de horas ordinarias y extraordinarias.
- Consulta de horas diurnas y nocturnas.
- Solicitud de vacaciones y otras ausencias.
- Solicitud de correcciones de registros horarios.

## 8. Autenticación y seguridad

La aplicación utiliza autenticación basada en JWT mediante su integración con Spring Security.

Existen dos perfiles principales:

| Rol | Responsabilidad |
|---|---|
| ADMIN | Administración de la empresa y sus trabajadores |
| EMPLOYEE | Gestión y consulta de la jornada individual |

La interfaz adapta las funcionalidades disponibles según el perfil autenticado.

Entre las medidas implementadas se encuentran:

- Formularios de autenticación con validaciones.
- Campos de contraseña protegidos visualmente.
- Comunicación autenticada con la API.
- Tratamiento de errores HTTP.
- Separación de funcionalidades por perfil.
- Configuración de entornos independientes.
- Eliminación de contraseñas fijas del código fuente de demostración.

La autorización efectiva de las operaciones corresponde al backend. Las restricciones visuales del frontend no sustituyen los controles de seguridad del servidor.

## 9. Diseño responsive

La interfaz está adaptada para diferentes tamaños de pantalla:

- Ordenadores de escritorio.
- Portátiles.
- Tabletas.
- Teléfonos móviles.

Durante el desarrollo se han utilizado diferentes técnicas de diseño responsive:

- CSS Grid.
- Flexbox.
- Media queries.
- Componentes adaptables.
- Tablas con desplazamiento.
- Reorganización de elementos según el espacio disponible.
- Adaptación de formularios, botones y paneles administrativos.

Uno de los retos técnicos ha sido adaptar los paneles con grandes cantidades de información a dispositivos móviles sin comprometer su funcionalidad.

## 10. Geolocalización

La aplicación incorpora la posibilidad de obtener la ubicación del dispositivo durante determinadas operaciones de registro horario.

La implementación contempla:

- Solicitud de permisos mediante el navegador.
- Obtención de latitud y longitud.
- Información sobre la precisión de la ubicación.
- Tratamiento de errores y permisos denegados.
- Comunicación de la ubicación al backend.
- Consulta de ubicaciones mediante OpenStreetMap.

La geolocalización se utiliza de forma puntual durante las operaciones correspondientes y no realiza un seguimiento continuo del trabajador.

El funcionamiento depende de los permisos del usuario, la disponibilidad del dispositivo y el contexto de seguridad del navegador.

Para utilizar esta funcionalidad desde otros dispositivos mediante una dirección de red local, normalmente será necesario configurar HTTPS.

## 11. Configuración de entornos

El proyecto dispone de tres configuraciones diferenciadas.

| Entorno | Configuración | API |
|---|---|---|
| Desarrollo | `environment.ts` | `http://localhost:8081/api` |
| Demostración | `environment.demo.ts` | `/api` mediante proxy |
| Producción | `environment.production.ts` | `/api` |

El entorno de demostración utiliza un proxy de Angular para redirigir las peticiones al backend disponible en el puerto 8082.

```text
Navegador
    │
    ▼
Angular :4200
    │
    ▼
Proxy /api
    │
    ▼
Spring Boot :8082
```

Esta configuración facilita la ejecución local de la aplicación y evita incorporar direcciones de red particulares en el código de demostración.

## 12. Requisitos de instalación

Para ejecutar el proyecto se necesita:

- Git.
- Node.js 24.
- npm.
- Angular CLI mediante las dependencias del proyecto.
- Backend Jornada Laboral API configurado y en ejecución.

Entorno utilizado durante el desarrollo:

| Herramienta | Versión |
|---|---|
| Node.js | 24.15.0 |
| npm | 12.0.2 |
| Angular | 21 |
| TypeScript | 5.9 |
| Sistema operativo | Windows 10 |
| Editor | Visual Studio Code |

## 13. Instalación del proyecto

Clonar el repositorio:

```powershell
git clone https://github.com/danniel7979/jornada-web-public.git
```

Acceder a la carpeta:

```powershell
cd jornada-web-public
```

Instalar las dependencias:

```powershell
npm.cmd ci
```

Se utiliza `npm ci` para realizar una instalación reproducible basada en el archivo `package-lock.json`.

En Linux y macOS se puede utilizar `npm` en lugar de `npm.cmd`.

## 14. Ejecutar el backend

El backend se encuentra disponible en un repositorio independiente:

[Repositorio público — Jornada Laboral API](https://github.com/danniel7979/jornada-api-public)

Es necesario seguir las instrucciones de su README para configurar Java, MySQL, las variables de entorno y el perfil de demostración.

El backend de demostración debe estar disponible en:

```text
http://localhost:8082
```

## 15. Ejecutar el frontend en modo demostración

Una vez iniciado el backend de demostración, ejecutar:

```powershell
npx.cmd ng serve --configuration=demo
```

Acceder desde el navegador:

```text
http://localhost:4200
```

El proxy redirige las peticiones `/api` al backend de demostración.

### Cuentas disponibles

| Perfil | Correo electrónico |
|---|---|
| Administradora | admin.demo@jornadalaboral.test |
| Trabajador | empleado.demo@jornadalaboral.test |

La contraseña de ambas cuentas corresponde al valor configurado mediante la variable de entorno del backend:

```text
JORNADA_DEMO_PASSWORD
```

Los botones de acceso rápido rellenan automáticamente el correo electrónico del perfil seleccionado. La contraseña debe introducirse manualmente.

Todos los nombres, correos electrónicos y registros incluidos en los datos iniciales de demostración son ficticios.

Si la base de datos de demostración ya contiene las cuentas, modificar la variable de entorno no implica necesariamente que sus contraseñas existentes se actualicen.

## 16. Ejecutar en modo desarrollo

```powershell
npm.cmd start
```

Frontend:

```text
http://localhost:4200
```

Backend esperado:

```text
http://localhost:8081/api
```

Para evaluar el proyecto se recomienda utilizar el modo demostración y una base de datos con información exclusivamente ficticia.

## 17. Pruebas automatizadas

El proyecto utiliza Vitest como herramienta de testing.

Para ejecutar las pruebas:

```powershell
npm.cmd test -- --watch=false
```

Las pruebas automatizadas forman parte del proceso de validación y mantenimiento del proyecto.

La compilación y el testing permiten detectar problemas derivados de modificaciones del código y actualizaciones de dependencias.

## 18. Compilación

Generar una compilación de producción:

```powershell
npm.cmd run build
```

Generar una compilación con la configuración de demostración:

```powershell
npx.cmd ng build --configuration=demo
```

Los archivos generados se encuentran dentro de:

```text
dist/jornada-web/
```

El proceso de compilación permite verificar las plantillas, el código TypeScript, los estilos y la configuración del proyecto.

Una compilación correcta no implica por sí sola que la aplicación esté preparada para su despliegue en producción.

## 19. Retos técnicos y soluciones implementadas

### Comunicación entre frontend y backend

Se han utilizado servicios HTTP y modelos TypeScript para organizar la comunicación con la API REST, gestionar respuestas y tratar errores de forma controlada.

### Configuración CORS

Durante las pruebas desde diferentes dispositivos se detectaron restricciones relacionadas con los orígenes permitidos.

La configuración de CORS del backend se externalizó para facilitar su adaptación a diferentes entornos sin modificar directamente el código fuente.

### Geolocalización desde dispositivos móviles

Las restricciones de seguridad de los navegadores dificultaban el acceso a la geolocalización mediante conexiones HTTP en la red local.

Se realizaron pruebas utilizando HTTPS local y certificados de desarrollo.

### Actualización de información

Se mejoró la actualización del historial de jornadas después de determinadas operaciones para reducir la necesidad de recargar manualmente la página.

### Adaptación responsive

Se revisaron las reglas SCSS y la distribución de los paneles para mejorar la visualización de información en pantallas pequeñas.

### Configuración del entorno de demostración

Se incorporó un proxy para centralizar las peticiones HTTP y facilitar la comunicación con el backend de demostración.

### Gestión de dependencias

Se revisaron las dependencias mediante `npm audit` y se aplicaron actualizaciones compatibles con la configuración existente, evitando migraciones automáticas que pudieran introducir cambios incompatibles.

## 20. Estado de seguridad de las dependencias

Durante la preparación de esta versión pública se realizó una revisión de las dependencias del frontend.

Resultados de la auditoría del 24 de diciembre de 2026:

| Gravedad | Antes | Después |
|---|---:|---:|
| Moderada | 18 | 12 |
| Alta | 15 | 7 |
| Crítica | 5 | 3 |
| **Total** | **38** | **22** |

Reducción del número de vulnerabilidades reportadas: **42,1 %**.

La auditoría limitada a dependencias de producción identificó una vulnerabilidad de gravedad alta relacionada con Angular Router y SSR.

No se aplicaron actualizaciones forzadas que implicasen una migración automática a una nueva versión principal de Angular.

Las vulnerabilidades pendientes requieren una revisión adicional antes de cualquier despliegue en producción.

Estos resultados corresponden a una fecha concreta y pueden variar con nuevas versiones de las dependencias y nuevos avisos de seguridad.

Para consultar el estado actualizado:

```powershell
npm.cmd audit
```

Para revisar las dependencias de producción:

```powershell
npm.cmd audit --omit=dev
```

## 21. Competencias técnicas demostradas

El desarrollo de este proyecto me ha permitido aplicar y ampliar conocimientos relacionados con:

- Desarrollo frontend con Angular y TypeScript.
- Desarrollo de aplicaciones full stack.
- Integración de APIs REST.
- Programación reactiva.
- Autenticación mediante JWT.
- Formularios reactivos y validaciones.
- Diseño responsive.
- Gestión de estados de interfaz.
- Tratamiento de errores HTTP.
- Configuración de entornos.
- Geolocalización mediante APIs del navegador.
- Testing automatizado.
- Gestión y auditoría de dependencias.
- Resolución de problemas técnicos.
- Control de versiones con Git.
- Documentación técnica de software.

## 22. Estado y limitaciones del proyecto

Esta versión está destinada a fines formativos, demostración técnica y portfolio profesional.

No está preparada para su utilización en un entorno laboral real ni garantiza el cumplimiento de los requisitos legales aplicables al registro horario.

Antes de cualquier despliegue real será necesario realizar revisiones adicionales de seguridad, privacidad, accesibilidad, rendimiento, infraestructura y cumplimiento normativo.

Se recomienda ejecutar la demostración únicamente en un entorno local y utilizar datos ficticios.

## 23. Repositorios del proyecto

| Componente | Repositorio |
|---|---|
| Frontend | [Jornada Laboral Web](https://github.com/danniel7979/jornada-web-public) |
| Backend | [Jornada Laboral API](https://github.com/danniel7979/jornada-api-public) |

## 24. Autor

**Daniel Porteiro Rodríguez**

Desarrollador Full Stack orientado al desarrollo de aplicaciones web, APIs REST y soluciones de gestión empresarial.

- GitHub: [danniel7979](https://github.com/danniel7979)
- Portfolio: [Portfolio profesional](https://portfolio-daniel-beryl.vercel.app/#proyectos)

Proyecto desarrollado como parte de mi evolución profesional dentro del sector tecnológico, aplicando conocimientos adquiridos mediante formación, aprendizaje autónomo y resolución de problemas reales de desarrollo.

## 25. Licencia

Este proyecto se distribuye bajo la licencia MIT.

Consulta el archivo `LICENSE` para conocer las condiciones de uso, modificación y distribución.