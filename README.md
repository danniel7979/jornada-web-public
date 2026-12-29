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

La estructura del proyecto separa las páginas, los modelos
de datos, los servicios, los mecanismos de autenticación,
las pruebas automatizadas y las configuraciones de entorno.

### Estructura simplificada del proyecto

```text
src/
├── app/
│   ├── core/
│   │   ├── guards/
│   │   ├── models/
│   │   └── services/
│   ├── pages/
│   │   ├── auth/
│   │   │   └── login/
│   │   │       ├── login.ts
│   │   │       ├── login.html
│   │   │       ├── login.scss
│   │   │       └── login.spec.ts
│   │   ├── dashboard/
│   │   └── employees/
│   ├── app.routes.ts
│   ├── app.routes.spec.ts
│   └── app.spec.ts
├── environments/
│   ├── environment.ts
│   ├── environment.demo.ts
│   └── environment.production.ts
├── index.html
└── main.ts

public/
.github/
├── workflows/
│   └── frontend-build.yml
angular.json
package.json
package-lock.json
proxy.demo.conf.json
README.md
LICENSE
```

### Responsabilidades de los componentes

| Elemento | Responsabilidad |
|---|---|
| core/guards | Protección de rutas y restricciones de acceso |
| core/models | Representación tipada de los datos |
| core/services | Comunicación con la API y servicios compartidos |
| pages/auth/login | Inicio de sesión y acceso a la demostración |
| pages/dashboard | Panel principal de gestión laboral |
| pages/employees | Gestión de trabajadores |
| environments | Configuración independiente de entornos |
| app.routes.ts | Configuración de navegación |
| Archivos .spec.ts | Pruebas automatizadas |
| proxy.demo.conf.json | Comunicación con el backend demo |
| .github/workflows | Automatización de pruebas y compilación |

### Organización de la autenticación

La autenticación se distribuye entre diferentes elementos
con responsabilidades independientes:

- Componente Login para gestionar el formulario de acceso.
- Servicio de autenticación para comunicarse con el backend.
- Modelos TypeScript para representar las peticiones
  y respuestas de autenticación.
- Interceptor HTTP para incorporar el token JWT.
- Guards para controlar el acceso a determinadas rutas.
- Configuración de entornos para habilitar las
  funcionalidades específicas de demostración.

Esta organización facilita el mantenimiento y evita
concentrar toda la lógica de autenticación en un único
componente.

### Eliminación de código obsoleto

Tras deshabilitar el registro autónomo de empresas
en el backend, se eliminaron del frontend los elementos
asociados a esta funcionalidad:

- Componente de registro.
- Plantilla HTML de registro.
- Estilos SCSS de registro.
- Modelos de petición y respuesta de registro.
- Método de registro del servicio de autenticación.
- Referencias innecesarias en el interceptor HTTP.

La antigua ruta /register se conserva únicamente
como redirección hacia /login.

### Organización de las pruebas automatizadas

Las pruebas se mantienen próximas a los elementos
del código que verifican.

Esta organización facilita identificar las pruebas
asociadas a cada componente o funcionalidad.

Actualmente existen cuatro archivos de pruebas
que contienen un total de quince pruebas automatizadas.

### Criterios de organización y mantenimiento

- Separación de responsabilidades.
- Modelos TypeScript para representar los datos de la API.
- Servicios para centralizar las peticiones HTTP.
- Componentes organizados por funcionalidades.
- Protección de rutas mediante guards.
- Configuración independiente para cada entorno.
- Gestión reactiva del estado mediante Signals y RxJS.
- Validación de formularios antes de enviar peticiones.
- Carga diferida de funcionalidades.
- Eliminación de código obsoleto.
- Incorporación progresiva de pruebas automatizadas.
- Control de versiones mediante Git.
- Integración continua mediante GitHub Actions.

El objetivo de esta organización es facilitar
la evolución del proyecto, mejorar su mantenibilidad
y reducir el riesgo de regresiones.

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

La aplicación utiliza autenticación basada en JWT mediante su
integración con Spring Security.

### Perfiles de usuario

La versión pública dispone de dos perfiles:

| Rol | Responsabilidad |
|---|---|
| ADMIN | Administración de la empresa y sus trabajadores |
| EMPLOYEE | Gestión y consulta de la jornada individual |

La interfaz adapta las funcionalidades disponibles según
el perfil autenticado.

### Medidas de seguridad implementadas

- Formularios de autenticación con validaciones.
- Campos de contraseña protegidos visualmente.
- Comunicación autenticada con la API mediante JWT.
- Interceptor HTTP para incorporar el token de autenticación.
- Protección de rutas mediante guards de Angular.
- Separación de funcionalidades por perfil.
- Tratamiento de errores HTTP.
- Configuración independiente de los entornos.
- Eliminación del registro autónomo de empresas.
- Autocompletado de credenciales ficticias exclusivamente
  en modo demostración.

### Eliminación del registro público de empresas

La creación autónoma de empresas está deshabilitada en todos
los entornos de la versión pública.

Para adaptar el frontend a esta política de seguridad se han
realizado las siguientes modificaciones:

- Eliminación del componente de registro.
- Eliminación de sus plantillas HTML y estilos SCSS.
- Eliminación del enlace de creación de empresas.
- Eliminación del método de registro del servicio de autenticación.
- Eliminación de los modelos TypeScript asociados al registro.
- Actualización del interceptor de autenticación.
- Redirección de la antigua ruta /register hacia /login.

Esta redirección permite mantener una navegación coherente
cuando se intenta acceder a una dirección antigua.

### Protección de rutas

| Ruta | Acceso |
|---|---|
| /login | Público |
| /register | Redirección a /login |
| /dashboard | Usuario autenticado |
| /employees | Administrador autenticado |

La protección de rutas utiliza authGuard y adminGuard
según las necesidades de cada página.

La configuración de rutas ha sido verificada mediante
seis pruebas automatizadas.

También se ha comprobado manualmente la redirección
de /register en los entornos demo y desarrollo.

### Credenciales de demostración

El entorno demo permite completar automáticamente el correo
electrónico y la contraseña de las cuentas ficticias.

Esta funcionalidad permanece deshabilitada en los entornos
de desarrollo normal y producción.

Las credenciales de demostración son públicas, intencionadas
y destinadas exclusivamente a la evaluación local del proyecto.

No deben utilizarse como credenciales privadas ni comerciales.

El autocompletado no evita las validaciones de autenticación
realizadas por el backend.

### Responsabilidad de la autorización

La autorización efectiva de las operaciones corresponde
al backend mediante Spring Security.

Los guards, las redirecciones y las restricciones visuales
del frontend no sustituyen los controles de seguridad
del servidor.

La evolución comercial del proyecto contempla una arquitectura
SaaS privada con administración centralizada mediante el
rol SUPER_ADMIN.

Este rol no está disponible en la versión pública.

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

El proyecto dispone de tres configuraciones diferenciadas
que permiten adaptar el comportamiento de la aplicación
sin modificar su lógica principal.

| Entorno | Archivo | API | Autocompletado demo |
|---|---|---|---|
| Desarrollo | environment.ts | http://localhost:8081/api | No |
| Demostración | environment.demo.ts | /api mediante proxy | Sí |
| Producción | environment.production.ts | /api | No |

### Configuración del entorno de desarrollo

```typescript
export const environment = {
  production: false,
  demo: false,
  apiUrl: 'http://localhost:8081/api',
  demoPassword: ''
};
```

### Configuración del entorno de demostración

```typescript
export const environment = {
  production: false,
  demo: true,
  apiUrl: '/api',
  demoPassword: 'JornadaDemo2026!'
};
```

### Configuración del entorno de producción

```typescript
export const environment = {
  production: true,
  demo: false,
  apiUrl: '/api',
  demoPassword: ''
};
```

### Responsabilidad de las propiedades

| Propiedad | Finalidad |
|---|---|
| production | Identificar la configuración de producción |
| demo | Habilitar las funcionalidades específicas de demostración |
| apiUrl | Configurar la dirección de acceso a la API REST |
| demoPassword | Configurar la contraseña ficticia de demostración |

La propiedad demoPassword permanece vacía en los entornos
de desarrollo normal y producción.

### Comunicación mediante proxy

El entorno de demostración utiliza un proxy de Angular
para redirigir las peticiones al backend disponible
en el puerto 8082.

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
    │
    ▼
MySQL :3306
    │
    ▼
jornada_public_demo
```

La configuración del proxy se encuentra en el archivo
proxy.demo.conf.json.

### Separación de la base de datos de demostración

El backend público utiliza una base de datos independiente
para ejecutar la demostración.

| Elemento | Configuración |
|---|---|
| Base de datos | jornada_public_demo |
| Usuario MySQL | jornada_public_app |
| Puerto del frontend | 4200 |
| Puerto del backend | 8082 |
| Puerto de MySQL | 3306 |
| Migraciones Flyway | V1 y V2 |

Esta separación permite evitar incompatibilidades con
las migraciones de la arquitectura SaaS privada y reducir
el riesgo de modificaciones accidentales sobre otras
bases de datos.

### Ventajas de la separación de entornos

- Configuración independiente de las direcciones de la API.
- Separación de funcionalidades específicas de demostración.
- Instalaciones locales reproducibles.
- Reducción del riesgo de utilizar datos reales.
- Mayor facilidad de mantenimiento.
- Separación entre la demostración pública y la evolución comercial.

### Consideraciones de seguridad

Los archivos de entorno de Angular forman parte del código
que puede llegar al navegador del usuario.

Por este motivo, no deben contener contraseñas privadas,
secretos JWT, claves privadas ni credenciales de MySQL.

La contraseña incluida en environment.demo.ts es pública,
ficticia e intencionada.

Las credenciales privadas de la base de datos y los secretos
de autenticación se gestionan exclusivamente en el backend.

La configuración de producción requiere una infraestructura
adecuada para dirigir las peticiones /api al servidor.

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

### Tecnologías del backend

| Tecnología | Versión o finalidad |
|---|---|
| Java | 21 |
| Spring Boot | 4.0.8 |
| Spring Security | Autenticación y autorización |
| Spring Data JPA | Persistencia |
| Hibernate | Mapeo objeto-relacional |
| MySQL | 8 |
| Flyway | Migraciones de base de datos |
| Maven | Gestión de dependencias y compilación |
| JUnit y Mockito | Pruebas automatizadas |

### Configuración del entorno de demostración

Antes de iniciar el frontend es necesario seguir las
instrucciones del README del backend para configurar
Java, MySQL y las variables de entorno correspondientes.

La configuración de demostración utiliza:

| Elemento | Valor |
|---|---|
| Perfil Spring Boot | demo |
| Base de datos | jornada_public_demo |
| Usuario MySQL | jornada_public_app |
| Puerto MySQL | 3306 |
| Puerto backend | 8082 |
| Migraciones Flyway | V1 y V2 |
| Validación Hibernate | validate |

### Variables de entorno necesarias

| Variable | Finalidad |
|---|---|
| SPRING_PROFILES_ACTIVE | Activar el perfil demo |
| JORNADA_PUBLIC_DEMO_DB_PASSWORD | Contraseña privada de MySQL |
| JORNADA_JWT_SECRET | Secreto utilizado para firmar los tokens JWT |
| JORNADA_DEMO_PASSWORD | Contraseña de las cuentas ficticias |

Las credenciales privadas deben configurarse exclusivamente
en el entorno de ejecución del backend.

Para garantizar la compatibilidad con el autocompletado
del frontend, la contraseña de demostración debe configurarse
con el siguiente valor:

```powershell
$env:JORNADA_DEMO_PASSWORD = "JornadaDemo2026!"
```

### Iniciar el backend

Una vez completada la configuración descrita en el
repositorio del backend, ejecutar desde su directorio:

```powershell
.\mvnw.cmd spring-boot:run
```

El backend de demostración debe estar disponible en:

```text
http://localhost:8082
```

### Inicialización de la base de datos

Durante el primer arranque sobre una base de datos vacía:

1. Flyway aplica las migraciones V1 y V2.
2. Hibernate valida la estructura del esquema.
3. El inicializador genera una empresa ficticia.
4. Se crean las cuentas de administrador y empleado.
5. Se generan registros laborales de demostración.

### Validaciones realizadas

El 28 de diciembre de 2026 se verificó correctamente
la inicialización del nuevo entorno de demostración
mediante MySQL 8.0.45.

| Comprobación | Resultado |
|---|---|
| Inicialización del esquema | Correcta |
| Migraciones Flyway V1 y V2 | Correctas |
| Tiempo de aplicación de migraciones | 1,345 segundos |
| Validación mediante Hibernate | Correcta |
| Generación de datos ficticios | Correcta |
| Autenticación de administrador | Correcta |
| Autenticación de empleado | Correcta |

El 29 de diciembre de 2026 se ejecutaron nuevamente
las 28 pruebas automatizadas del backend.

Todas finalizaron correctamente, sin fallos,
errores ni pruebas omitidas.

### Consideraciones importantes

- No es necesario utilizar bases de datos del entorno comercial.
- No deben utilizarse datos personales o laborales reales.
- Las credenciales de demostración son públicas y ficticias.
- Los secretos JWT y las contraseñas de MySQL no deben
  incorporarse al código fuente del frontend.
- La validación independiente del entorno normal mediante
  MySQL permanece pendiente.
- La demostración está destinada a su ejecución local.

## 15. Ejecutar el frontend en modo demostración

El modo demostración permite evaluar las funcionalidades
de Jornada Laboral utilizando cuentas y registros ficticios,
sin necesidad de registrar una nueva empresa.

### Iniciar la aplicación

Una vez iniciado el backend de demostración, ejecutar
desde el directorio del frontend:

```powershell
npx.cmd ng serve --configuration=demo
```

Acceder desde el navegador:

```text
http://localhost:4200
```

El proxy de Angular redirige las peticiones /api al
backend de demostración disponible en el puerto 8082.

### Cuentas disponibles

| Perfil | Correo electrónico | Contraseña ficticia |
|---|---|---|
| Administradora | admin.demo@jornadalaboral.test | JornadaDemo2026! |
| Trabajador | empleado.demo@jornadalaboral.test | JornadaDemo2026! |

### Acceso rápido mediante autocompletado

La pantalla de inicio de sesión incorpora dos botones
específicos para facilitar el acceso a la demostración.

El procedimiento de acceso es el siguiente:

1. Seleccionar el perfil de administrador o empleado.
2. El formulario completa automáticamente el correo electrónico.
3. El formulario completa automáticamente la contraseña ficticia.
4. Se eliminan los mensajes de error anteriores.
5. Pulsar el botón de inicio de sesión.
6. El backend valida las credenciales y genera el token JWT
   si la autenticación es correcta.

El usuario también puede introducir manualmente
las credenciales disponibles.

### Implementación técnica

El autocompletado utiliza las siguientes tecnologías:

- Angular Reactive Forms.
- Angular Signals.
- Configuración de entornos.
- TypeScript.
- Servicio de autenticación.
- HttpClient.
- Autenticación mediante JWT.

La lógica del componente Login consulta la propiedad
demo del entorno antes de permitir el autocompletado.

La contraseña ficticia se obtiene mediante la propiedad
demoPassword definida en environment.demo.ts.

Esta implementación evita habilitar el autocompletado
en los entornos de desarrollo normal y producción.

### Sincronización con el backend

Para garantizar la compatibilidad entre las credenciales
del frontend y las cuentas generadas por el backend,
debe configurarse la siguiente variable de entorno:

```powershell
$env:JORNADA_DEMO_PASSWORD = "JornadaDemo2026!"
```

Esta variable debe establecerse en la terminal del backend
antes de iniciar Spring Boot.

Si las cuentas ficticias ya existen en la base de datos,
modificar esta variable no actualiza automáticamente
sus contraseñas almacenadas.

### Validaciones realizadas

| Comprobación | Resultado |
|---|---|
| Autocompletado del administrador | Correcto |
| Autocompletado del empleado | Correcto |
| Autenticación real del administrador | Correcta |
| Autenticación real del empleado | Correcta |
| Autocompletado deshabilitado en modo normal | Verificado mediante pruebas unitarias |
| Redirección de /register en modo demo | Correcta |
| Redirección de /register en modo desarrollo | Correcta |

Las pruebas funcionales de autenticación se realizaron
el 28 de diciembre de 2026 utilizando el nuevo esquema
jornada_public_demo en MySQL.

### Consideraciones de seguridad

- Las credenciales de demostración son públicas y ficticias.
- El autocompletado no constituye un mecanismo alternativo
  de autenticación.
- El backend mantiene la responsabilidad de validar
  las credenciales y autorizar las operaciones.
- El registro autónomo de empresas está deshabilitado.
- No deben introducirse datos personales o laborales reales.
- No deben reutilizarse estas contraseñas en otros sistemas.
- La demostración permite modificar información según
  los permisos del perfil autenticado.
- No existe un mecanismo automático de restauración
  periódica de los datos ficticios.
- No se recomienda exponer directamente esta demostración
  a Internet.

Todos los nombres, correos electrónicos y registros incluidos
en los datos iniciales de demostración son ficticios.

El objetivo de este entorno es facilitar la evaluación
funcional y técnica del proyecto dentro de un portfolio
profesional.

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

El proyecto utiliza Vitest y Angular TestBed para verificar
el comportamiento de diferentes componentes y configuraciones
del frontend.

### Tecnologías de testing

| Tecnología | Finalidad |
|---|---|
| Vitest | Ejecución de pruebas automatizadas |
| Angular TestBed | Configuración y aislamiento de componentes |
| Mocks | Simulación de servicios y dependencias |
| Assertions | Verificación de resultados esperados |
| GitHub Actions | Automatización de pruebas mediante CI |

### Ejecutar las pruebas

Desde el directorio del frontend:

```powershell
npm.cmd test -- --watch=false
```

### Resultados de las pruebas automatizadas

Resultados verificados el 28 de diciembre de 2026
mediante Vitest 4.1.12.

| Archivo de pruebas | Pruebas | Superadas | Fallidas |
|---|---:|---:|---:|
| app.spec.ts | 2 | 2 | 0 |
| app.routes.spec.ts | 6 | 6 | 0 |
| login.spec.ts | 6 | 6 | 0 |
| scheduled-shift.spec.ts | 1 | 1 | 0 |
| **Total** | **15** | **15** | **0** |

| Indicador | Resultado |
|---|---:|
| Archivos de pruebas | 4 |
| Pruebas ejecutadas | 15 |
| Pruebas superadas | 15 |
| Pruebas fallidas | 0 |
| Tasa de éxito | 100 % |
| Duración reportada por Vitest | 6,06 segundos |

### Pruebas de configuración de rutas

El archivo app.routes.spec.ts incorpora seis pruebas
destinadas a verificar:

- Redirección de /register hacia /login.
- Ausencia del componente de registro.
- Configuración de la ruta pública de autenticación.
- Protección del dashboard mediante authGuard.
- Protección de la gestión de empleados mediante
  authGuard y adminGuard.
- Configuración de la ruta comodín.

Estas pruebas verifican la configuración estática
de las rutas de Angular.

No sustituyen las pruebas de navegación real ni las
validaciones de autorización del backend.

### Pruebas del componente Login

El archivo login.spec.ts incorpora seis pruebas
destinadas a verificar:

- Creación del componente.
- Inicialización del formulario vacío.
- Autocompletado de las credenciales del administrador.
- Autocompletado de las credenciales del empleado.
- Eliminación de mensajes de error anteriores.
- Desactivación del autocompletado en modo normal.

Las pruebas utilizan dependencias simuladas para evitar
peticiones HTTP reales durante su ejecución.

### Resolución de problemas durante el testing

Durante la incorporación de las pruebas del componente
Login se detectó un error relacionado con la inicialización
de la plantilla y las dependencias de Angular.

El error identificado fue:

```text
TypeError: Cannot read properties of null
(reading 'firstCreatePass')
```

Para aislar la lógica del componente se utilizó
TestBed.overrideComponent(), sustituyendo temporalmente
la plantilla y sus importaciones dentro del entorno
de pruebas.

Esta solución permitió verificar la lógica TypeScript
sin depender del renderizado de la plantilla HTML.

Tras aplicar esta modificación, las seis pruebas
del componente Login finalizaron correctamente.

La causa interna exacta del error de renderizado
no ha sido investigada completamente.

### Evolución de las pruebas del frontend

| Fase | Número de pruebas |
|---|---:|
| Versión pública inicial | 3 |
| Incorporación de pruebas de rutas | 9 |
| Incorporación de pruebas de autenticación | 15 |

| Indicador | Resultado |
|---|---:|
| Pruebas iniciales | 3 |
| Pruebas actuales | 15 |
| Nuevas pruebas incorporadas | 12 |
| Incremento del número de pruebas | 400 % |

### Evolución global del proyecto público

| Componente | Pruebas iniciales | Pruebas actuales | Incremento |
|---|---:|---:|---:|
| Backend | 16 | 28 | 75 % |
| Frontend | 3 | 15 | 400 % |
| **Total** | **19** | **43** | **126,32 %** |

Las pruebas del frontend fueron verificadas el
28 de diciembre de 2026.

Las pruebas del backend fueron verificadas nuevamente
el 29 de diciembre de 2026.

En conjunto, las 43 pruebas automatizadas finalizaron
correctamente en sus respectivas ejecuciones locales.

### Integración continua

El proyecto dispone de un flujo de integración continua
mediante GitHub Actions.

El flujo está configurado para realizar:

1. Preparación del entorno Node.js.
2. Instalación reproducible de dependencias mediante npm ci.
3. Ejecución de pruebas automatizadas.
4. Compilación de producción de Angular.

La integración continua permite detectar regresiones
derivadas de futuras modificaciones del código.

### Limitaciones del testing actual

- No se ha medido la cobertura completa del código fuente.
- Las pruebas de rutas verifican su configuración estática.
- Las pruebas del componente Login aíslan la lógica TypeScript.
- No se verifica directamente la interacción con la
  plantilla HTML del componente Login.
- Las pruebas unitarias no realizan peticiones HTTP reales.
- Se requieren pruebas adicionales de integración.
- Se requiere ampliar las pruebas de extremo a extremo.
- Se requiere verificar la autorización de operaciones
  en diferentes escenarios.

Los porcentajes de incremento representan el crecimiento
del número de pruebas automatizadas, no la cobertura
del código fuente.

Una tasa de éxito del 100 % no garantiza la ausencia
de errores ni sustituye una auditoría integral de seguridad.

## 18. Compilación

Angular CLI permite generar compilaciones adaptadas
a diferentes configuraciones del proyecto.

### Compilación de producción

```powershell
npm.cmd run build -- --configuration=production
```

### Compilación de demostración

```powershell
npm.cmd run build -- --configuration=demo
```

Los archivos generados se encuentran dentro de:

```text
dist/jornada-web/
```

### Resultados de compilación

Resultados verificados el 28 de diciembre de 2026,
después de incorporar las mejoras de autenticación
y las nuevas pruebas automatizadas.

| Indicador | Demostración | Producción |
|---|---:|---:|
| Tiempo de compilación | 7,125 s | 7,206 s |
| Tamaño inicial total | 2,04 MB | 484,06 kB |
| Archivo principal main.js | 511,03 kB | 182,25 kB |
| Módulo diferido de empleados | 371,87 kB | 137,01 kB |
| Transferencia inicial estimada | No reportada | 107,87 kB |
| Resultado | Correcto | Correcto |

Ambas compilaciones finalizaron satisfactoriamente.

### Comparación del tamaño de los archivos

| Indicador | Reducción aproximada en producción |
|---|---:|
| Tamaño inicial total | 76,27 % |
| Archivo principal main.js | 64,34 % |
| Módulo diferido de empleados | 63,16 % |

Estas diferencias reflejan principalmente las optimizaciones
aplicadas por Angular en la configuración de producción.

No representan exclusivamente una reducción conseguida
mediante las últimas modificaciones del código fuente.

### Carga diferida de funcionalidades

La aplicación utiliza lazy loading para cargar
la página de gestión de empleados cuando se necesita.

Esta configuración permite:

- Separar funcionalidades en archivos independientes.
- Evitar cargar inicialmente todo el código de la aplicación.
- Reducir el tamaño de los recursos iniciales.
- Facilitar la organización de funcionalidades.

La ruta de empleados utiliza loadComponent para realizar
la carga diferida del componente correspondiente.

### Optimización de producción

La configuración de producción permite aprovechar
las optimizaciones proporcionadas por Angular CLI,
entre las que se encuentran:

- Minificación del código JavaScript.
- Eliminación de código innecesario mediante tree shaking.
- Optimización de los recursos generados.
- Separación del código en diferentes archivos.
- Reducción del tamaño de los recursos distribuidos.

### Validaciones realizadas

| Comprobación | Resultado |
|---|---|
| Compilación TypeScript | Correcta |
| Compilación de plantillas Angular | Correcta |
| Procesamiento de estilos SCSS | Correcto |
| Configuración de demostración | Correcta |
| Configuración de producción | Correcta |
| Generación de archivos distribuibles | Correcta |

### Integración continua

GitHub Actions está configurado para ejecutar
automáticamente la compilación de producción
después de la instalación de dependencias y
la ejecución de las pruebas automatizadas.

Este procedimiento permite detectar posibles
regresiones durante la evolución del proyecto.

### Limitaciones de las métricas

Los tiempos de compilación dependen del hardware,
las dependencias, la configuración y el estado
del entorno de desarrollo.

Los tamaños de transferencia son estimaciones
proporcionadas por las herramientas de compilación.

No se han realizado todavía mediciones exhaustivas
mediante Lighthouse, Core Web Vitals o pruebas
de rendimiento bajo diferentes condiciones de red.

Una compilación correcta no garantiza por sí sola
que la aplicación esté preparada para su utilización
en un entorno empresarial de producción.

## 19. Retos técnicos y soluciones implementadas

Durante el desarrollo del proyecto se han identificado
diferentes problemas técnicos relacionados con la arquitectura,
la seguridad, la comunicación entre aplicaciones, la experiencia
de usuario y las pruebas automatizadas.

### Comunicación entre frontend y backend

Se han utilizado servicios HTTP y modelos TypeScript para
organizar la comunicación con la API REST, gestionar respuestas
y tratar errores de forma controlada.

Esta separación facilita el mantenimiento y evita distribuir
la lógica de comunicación entre diferentes componentes.

### Configuración CORS

Durante las pruebas desde diferentes dispositivos se detectaron
restricciones relacionadas con los orígenes permitidos.

La configuración de CORS del backend se externalizó mediante
variables de entorno para facilitar su adaptación sin modificar
directamente el código fuente.

### Geolocalización desde dispositivos móviles

Las restricciones de seguridad de los navegadores dificultaban
el acceso a la geolocalización mediante conexiones HTTP
en la red local.

Se realizaron pruebas utilizando HTTPS local y certificados
de desarrollo.

Esta solución permitió verificar la geolocalización desde
dispositivos móviles en un contexto seguro para el navegador.

### Actualización de información

Se mejoró la actualización del historial de jornadas después
de determinadas operaciones para reducir la necesidad
de recargar manualmente la página.

### Adaptación responsive

Se revisaron las reglas SCSS y se eliminaron declaraciones
duplicadas que interferían con la distribución de los paneles.

Se utilizaron CSS Grid, Flexbox y media queries para mejorar
la visualización de información en diferentes tamaños
de pantalla.

### Configuración del entorno de demostración

Se incorporó un proxy de Angular para centralizar las
peticiones HTTP y facilitar la comunicación con el backend.

La utilización de una dirección relativa /api permite
evitar direcciones de red particulares dentro del código
de demostración.

### Gestión de dependencias

Se revisaron las dependencias mediante npm audit y se
aplicaron actualizaciones compatibles con la configuración
existente.

Se evitó realizar actualizaciones forzadas que pudieran
introducir incompatibilidades con Angular.

El número de vulnerabilidades reportadas pasó de 38 a 22
durante la revisión del 24 de diciembre de 2026.

Las vulnerabilidades restantes requieren una revisión
adicional antes de cualquier despliegue real.

### Eliminación del registro autónomo de empresas

Problema identificado:

El frontend mantenía componentes, servicios, modelos y
rutas relacionados con el registro autónomo de empresas,
aunque esta funcionalidad había sido eliminada del backend.

Solución implementada:

- Eliminación del componente de registro.
- Eliminación de sus plantillas y estilos.
- Eliminación de los modelos asociados.
- Actualización del servicio de autenticación.
- Actualización del interceptor HTTP.
- Eliminación del enlace de creación de empresas.
- Redirección de /register hacia /login.

Justificación técnica:

Mantener la coherencia entre el frontend y el backend,
eliminar código innecesario y evitar ofrecer funcionalidades
que ya no están disponibles.

Resultado:

La redirección fue verificada manualmente en los entornos
de demostración y desarrollo.

También se incorporaron seis pruebas automatizadas para
verificar la configuración de rutas.

### Recuperación del autocompletado de credenciales demo

Problema identificado:

Los botones de acceso rápido completaban el correo electrónico
de las cuentas ficticias, pero requerían introducir
manualmente la contraseña.

Solución implementada:

Se incorporó la propiedad demoPassword a las configuraciones
de entorno de Angular.

El componente Login utiliza esta propiedad únicamente
cuando el modo demostración está habilitado.

Justificación técnica:

Mejorar la experiencia de evaluación del proyecto sin
introducir credenciales privadas en el frontend ni eliminar
las validaciones de autenticación del backend.

Resultado:

Se verificó correctamente el acceso de administrador
y empleado mediante las cuentas ficticias.

El autocompletado permanece deshabilitado en los entornos
de desarrollo normal y producción.

### Incompatibilidad de migraciones Flyway

Problema identificado:

La antigua base de datos de demostración contenía una
migración V3 correspondiente a la arquitectura SaaS privada.

El backend público únicamente dispone de las migraciones
V1 y V2, lo que provocaba una advertencia relacionada
con el historial de migraciones.

Solución implementada:

- Creación del esquema independiente jornada_public_demo.
- Creación del usuario MySQL jornada_public_app.
- Limitación de sus permisos al esquema de demostración.
- Externalización de la contraseña mediante una variable
  de entorno específica.
- Inicialización del esquema desde una base de datos vacía.

Justificación técnica:

Preservar el historial de migraciones, evitar modificaciones
sobre bases de datos anteriores y separar los datos ficticios
del entorno comercial.

Resultado:

- Migraciones V1 y V2 aplicadas correctamente.
- Tiempo de aplicación de migraciones: 1,345 segundos.
- Validación satisfactoria mediante Hibernate.
- Advertencia de incompatibilidad V3 no reproducida.
- Autenticación correcta de ambos perfiles.

### Resolución de errores durante las pruebas de Angular

Problema identificado:

Las seis pruebas iniciales del componente Login fallaban
durante la inicialización de su plantilla.

El error hacía referencia a la propiedad firstCreatePass
durante el proceso interno de renderizado de Angular.

Solución implementada:

Se utilizó TestBed.overrideComponent() para aislar
la lógica TypeScript del componente y sustituir
temporalmente su plantilla e importaciones.

También se utilizaron dependencias simuladas para evitar
peticiones HTTP reales.

Justificación técnica:

Separar las pruebas de lógica del componente de las
pruebas de renderizado e interacción con la interfaz.

Resultado:

Las seis pruebas del componente Login finalizaron
correctamente después de aplicar el aislamiento.

La causa interna exacta del error de renderizado permanece
pendiente de investigación.

### Ampliación de las pruebas automatizadas

El frontend ha evolucionado desde tres pruebas iniciales
hasta un total de quince pruebas automatizadas.

Las nuevas pruebas verifican la configuración de rutas
y la lógica del componente de autenticación.

| Indicador | Resultado |
|---|---:|
| Pruebas iniciales del frontend | 3 |
| Pruebas actuales del frontend | 15 |
| Nuevas pruebas | 12 |
| Incremento del número de pruebas | 400 % |
| Pruebas superadas | 15 |
| Pruebas fallidas | 0 |

El conjunto del proyecto público dispone de 43 pruebas
automatizadas superadas en sus respectivas ejecuciones
locales.

Estas cifras representan el crecimiento del número de
pruebas y no el porcentaje de cobertura del código fuente.

### Validación de las compilaciones

Después de las modificaciones realizadas se verificaron
las compilaciones de Angular en modo demostración
y producción.

Ambas finalizaron correctamente.

La configuración de producción genera un tamaño inicial
aproximado de 484,06 kB, frente a los 2,04 MB de la
configuración de demostración.

Esta diferencia corresponde principalmente a las
optimizaciones aplicadas por Angular CLI.

### Metodología de resolución de problemas

Durante la evolución del proyecto se ha seguido un
procedimiento basado en:

1. Identificación del problema.
2. Análisis del comportamiento observado.
3. Revisión del código y la configuración.
4. Selección de una solución técnica.
5. Implementación controlada de los cambios.
6. Ejecución de pruebas automatizadas.
7. Validación funcional.
8. Documentación de resultados y limitaciones.
9. Control de versiones mediante Git.
10. Validación mediante integración continua.

El objetivo es mantener una evolución organizada,
reproducible y verificable del software.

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

Esta versión está destinada a fines formativos,
demostración técnica y portfolio profesional.

El proyecto representa una aplicación full stack funcional
en evolución continua, pero no constituye una solución
certificada para su utilización en entornos laborales reales.

### Estado actual del frontend

- Interfaz desarrollada con Angular 21 y TypeScript.
- Diseño responsive.
- Integración con una API REST desarrollada en Spring Boot.
- Autenticación mediante JWT.
- Protección de rutas mediante guards.
- Separación de funcionalidades por perfil.
- Configuración independiente de entornos.
- Eliminación del registro autónomo de empresas.
- Autocompletado de credenciales ficticias en modo demo.
- Carga diferida de funcionalidades.
- Pruebas automatizadas mediante Vitest.
- Integración continua mediante GitHub Actions.

### Validaciones realizadas

| Comprobación | Resultado |
|---|---|
| Pruebas automatizadas del frontend | 15 de 15 |
| Pruebas automatizadas del backend | 28 de 28 |
| Total de pruebas superadas localmente | 43 de 43 |
| Compilación de demostración | Correcta |
| Compilación de producción | Correcta |
| Autenticación de administrador demo | Correcta |
| Autenticación de empleado demo | Correcta |
| Redirección de la antigua ruta de registro | Correcta |
| Inicialización de MySQL mediante Flyway | Correcta |
| Validación del esquema mediante Hibernate | Correcta |

### Limitaciones actuales de seguridad

- Las credenciales de demostración son públicas y ficticias.
- La demostración está destinada a su ejecución local.
- No existe un mecanismo automático de restauración
  periódica de los datos ficticios.
- Las cuentas de demostración permiten modificar información
  según los permisos del perfil autenticado.
- No se ha realizado una auditoría integral de seguridad.
- Existen vulnerabilidades pendientes en las dependencias.
- Se requiere revisar el alcance del interceptor HTTP
  para limitar el envío del token JWT a la API autorizada.
- Se requiere revisar el ciclo de vida y la revocación
  de los tokens de autenticación.
- La autorización efectiva depende de los controles
  implementados en el backend.

### Limitaciones de las pruebas automatizadas

- No se ha medido la cobertura completa del código fuente.
- Las pruebas de rutas verifican su configuración estática.
- Las pruebas del componente Login aíslan la lógica TypeScript.
- No se verifica directamente la interacción con la
  plantilla HTML del componente Login.
- La causa interna del error de renderizado detectado
  durante el testing permanece pendiente de investigación.
- Se requiere ampliar las pruebas de integración.
- Se requiere incorporar pruebas de extremo a extremo.
- La validación independiente del entorno normal mediante
  MySQL permanece pendiente.

### Mejoras pendientes de rendimiento y accesibilidad

- Evaluación mediante Lighthouse.
- Medición de Core Web Vitals.
- Pruebas bajo diferentes condiciones de red.
- Evaluación de rendimiento en dispositivos de gama baja.
- Revisión de accesibilidad conforme a WCAG.
- Validación adicional en diferentes navegadores.
- Ampliación de las pruebas responsive.
- Evaluación de la escalabilidad del sistema.

### Mejoras pendientes de infraestructura

- Configuración segura de HTTPS.
- Contenerización mediante Docker.
- Automatización del despliegue.
- Configuración de entornos de producción.
- Monitorización de aplicaciones.
- Gestión de registros de ejecución.
- Automatización de copias de seguridad.
- Procedimientos de recuperación ante fallos.
- Revisión de dependencias y actualizaciones de seguridad.

### Privacidad y cumplimiento normativo

Antes de utilizar la aplicación en un entorno laboral
real será necesario evaluar los requisitos legales
aplicables al registro de jornada y la protección
de datos personales.

Entre los aspectos que requieren revisión se encuentran:

- Tratamiento de datos personales.
- Conservación de registros laborales.
- Control de acceso a información sensible.
- Utilización de la geolocalización.
- Trazabilidad de las modificaciones.
- Derechos de acceso a la información.
- Políticas de seguridad y conservación de datos.

La implementación técnica de estas funcionalidades
no garantiza por sí sola el cumplimiento normativo.

### Evolución comercial del proyecto

La evolución comercial se desarrolla de manera independiente
en repositorios privados mediante una arquitectura SaaS.

La hoja de ruta contempla:

- Arquitectura multi-tenant.
- Aislamiento de información entre empresas.
- Administración centralizada mediante el rol SUPER_ADMIN.
- Alta controlada de empresas.
- Creación de administradores empresariales.
- Gestión de suscripciones.
- Gestión del estado de las empresas.
- Control de límites asociados a las suscripciones.
- Refuerzo de la seguridad y autorización.
- Contenerización mediante Docker.
- Automatización de despliegues.
- Adaptación para dispositivos Android.

Estas funcionalidades forman parte de la evolución
comercial y no deben interpretarse como funcionalidades
completamente implementadas o validadas en la versión pública.

### Separación entre la versión pública y comercial

La versión pública tiene como finalidad demostrar
competencias técnicas y facilitar la evaluación
funcional del proyecto.

La versión comercial evoluciona de manera independiente,
con sus propios repositorios, configuraciones y bases
de datos.

Esta separación permite mantener una demostración pública
sin exponer el desarrollo comercial privado.

### Recomendaciones de utilización

- Ejecutar la demostración en un entorno local.
- Utilizar exclusivamente datos ficticios.
- No reutilizar las credenciales de demostración.
- No exponer directamente el entorno demo a Internet.
- Revisar las dependencias antes de cualquier despliegue.
- Realizar las validaciones técnicas y legales necesarias
  antes de utilizar el sistema en un entorno empresarial.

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