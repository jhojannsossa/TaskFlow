<div align="center">

<img src="frontend/public/images/factoria-f5-logo.png" alt="Logo Factoría F5" width="145" />

# 🚀 TaskFlow

### Organiza tus tareas, colabora con tu equipo y visualiza tu progreso

**Proyecto final de desarrollo web Full Stack · 2026**

[![React](https://img.shields.io/badge/React-Frontend-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-Backend-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![GitHub](https://img.shields.io/badge/GitHub-Repositorio-181717?logo=github&logoColor=white)](https://github.com/jhojannsossa/TaskFlow)

[**📂 Código fuente**](https://github.com/jhojannsossa/TaskFlow) · [**🎬 Vídeo del proyecto**](frontend/public/videos/taskflow.mp4) · [**📋 Seguimiento en Jira**](https://cbbainboxbol.atlassian.net/browse/TAS-31) · [**👨‍💻 Perfil del desarrollador**](https://github.com/jhojannsossa)

</div>

---

## 📖 Acerca del proyecto

**TaskFlow** es una aplicación web para la gestión de tareas individuales y colaborativas. Permite organizar el trabajo en listas, registrar fechas límite y prioridades, controlar el estado de cada tarea y consultar estadísticas desde un panel de seguimiento.

La aplicación utiliza una arquitectura **frontend–API–base de datos**: React ofrece la interfaz, FastAPI procesa las solicitudes y PostgreSQL almacena la información. El proyecto fue desarrollado y presentado como trabajo académico de formación Full Stack.

> **Estado del proyecto:** versión académica revisada. Las mejoras y verificaciones adicionales se conservan en [TAS-31 — Mejoras a futuro](https://cbbainboxbol.atlassian.net/browse/TAS-31). No se declara un despliegue público de producción.

### 🧭 Navegación

[Funcionalidades](#-funcionalidades) · [Demostración](#-demostración-visual) · [Tecnologías](#-tecnologías-y-herramientas) · [Arquitectura](#-arquitectura) · [Instalación](#-instalación-local) · [Uso](#-guía-de-uso) · [Pruebas](#-pruebas-y-validación) · [Mejoras](#-mejoras-a-futuro)

## ✨ Funcionalidades

| Módulo | Descripción |
| --- | --- |
| 🔐 Autenticación | Registro, inicio y cierre de sesión de usuarios. |
| 👤 Perfil | Interfaz para consultar y gestionar datos del usuario. |
| ✅ Tareas | Crear, consultar, editar y eliminar tareas; definir descripción, prioridad y fecha límite. |
| 🔄 Estados | Clasificar tareas en **Por hacer**, **En progreso** y **Hecha**. |
| 🔎 Filtros | Filtrar por estado, fecha límite o ambas condiciones. |
| 📁 Listas | Crear y administrar listas personales y compartidas. |
| 👥 Colaboración | Añadir colaboradores y gestionar roles de propietario, editor y lector. |
| 🔔 Notificaciones | Módulo de notificaciones y preferencias de avisos. |
| 📊 Dashboard | Panel de estadísticas y seguimiento de tareas. |
| 🎨 Interfaz | Navegación lateral, identidad visual y vídeo de presentación en acceso y registro. |

**Alcance de validación:** se comprobaron manualmente los filtros por estado y fecha; la creación de listas compartidas y las operaciones de un colaborador Editor. En la revisión del rol Lector se detectó una restricción pendiente: la interfaz permite crear tareas en una lista compartida con permisos de solo lectura. Este hallazgo se documenta como mejora futura; no debe interpretarse que todos los permisos están completamente validados.

## 🎬 Demostración visual

### Vídeo de presentación

El proyecto incluye un recurso de vídeo utilizado en las pantallas de acceso y registro:

**[▶ Ver el vídeo de TaskFlow](frontend/public/videos/taskflow.mp4)**

> GitHub muestra y permite abrir el archivo de vídeo desde el repositorio. La reproducción integrada depende del visor utilizado.

### Identidad visual

<div align="center">
  <img src="frontend/public/images/factoria-f5-logo.png" alt="Identidad visual Factoría F5 presente en TaskFlow" width="190" />
</div>

### Capturas de la aplicación

Para mostrar capturas reales, guarda imágenes en `docs/screenshots/` con nombres como `login.png`, `dashboard.png`, `tareas.png` y `listas.png`. Después podrás insertar, por ejemplo:

```md
![Panel de TaskFlow](docs/screenshots/dashboard.png)
```

No se incluyen capturas simuladas ni enlaces a archivos que todavía no se han incorporado al repositorio.

## 🧰 Tecnologías y herramientas

| Capa / uso | Tecnología | Enlace |
| --- | --- | --- |
| Interfaz | React | [Documentación](https://react.dev/) |
| Herramienta de desarrollo | Vite | [Documentación](https://vite.dev/) |
| Lenguaje de interfaz | JavaScript, HTML y CSS | [MDN](https://developer.mozilla.org/es/) |
| Peticiones HTTP | Axios | [Documentación](https://axios-http.com/) |
| Iconos | Lucide React | [Documentación](https://lucide.dev/) |
| API REST | FastAPI | [Documentación](https://fastapi.tiangolo.com/) |
| Lenguaje del servidor | Python | [Descarga](https://www.python.org/downloads/) |
| ORM | SQLAlchemy | [Documentación](https://www.sqlalchemy.org/) |
| Base de datos | PostgreSQL | [Descarga](https://www.postgresql.org/download/) |
| Administración de base de datos | pgAdmin 4 | [Descarga](https://www.pgadmin.org/download/) |
| Migraciones de base de datos | Alembic | [Documentación](https://alembic.sqlalchemy.org/) |
| Pruebas | pytest | [Documentación](https://docs.pytest.org/) |
| Control de versiones | Git y GitHub | [Git](https://git-scm.com/) · [GitHub](https://github.com/) |
| Editor | Visual Studio Code | [Descarga](https://code.visualstudio.com/) |
| Gestión de trabajo | Jira | [Sitio oficial](https://www.atlassian.com/software/jira) |
| Diseño / prototipado | Figma | [Sitio oficial](https://www.figma.com/) |
| Plataforma considerada para despliegue frontend | Vercel | [Documentación](https://vercel.com/docs) |

> La presencia de una herramienta en la tabla no implica que exista un despliegue activo en ella.

## 🏗️ Arquitectura

```mermaid
flowchart LR
    U[Usuario / navegador] --> R[React + Vite]
    R -->|HTTP / JSON| A[API REST FastAPI]
    A --> S[SQLAlchemy]
    S --> P[(PostgreSQL)]
```

### Estructura principal

```text
TaskFlow/
├── backend/
│   ├── app/
│   │   ├── core/           # Configuración y seguridad
│   │   ├── database/       # Conexión y modelos base
│   │   ├── models/         # Entidades de datos
│   │   ├── routers/        # Endpoints de la API
│   │   ├── schemas/        # Validación y serialización
│   │   ├── services/       # Lógica de negocio
│   │   ├── tests/          # Pruebas automatizadas
│   │   └── main.py         # Aplicación FastAPI
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   ├── images/         # Recursos gráficos
│   │   └── videos/         # Vídeo de presentación
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Vistas de la aplicación
│   │   └── services/       # Comunicación con la API
│   └── package.json
├── docs/                    # Documentación del proyecto
└── README.md
```

## 🚀 Instalación local

Estas instrucciones están orientadas a **Windows con Git Bash y VS Code**, aunque el proyecto puede adaptarse a otros sistemas operativos.

### Requisitos previos

Instala y verifica:

- [Git](https://git-scm.com/downloads)
- [Node.js y npm](https://nodejs.org/) (versión compatible con Vite y el `package.json` del proyecto)
- [Python](https://www.python.org/downloads/) (versión compatible con `backend/requirements.txt`)
- [PostgreSQL](https://www.postgresql.org/download/) y, opcionalmente, [pgAdmin 4](https://www.pgadmin.org/download/)
- [Visual Studio Code](https://code.visualstudio.com/)

```bash
 git --version
 node --version
 npm --version
 python --version
```

### 1. Clonar el repositorio

```bash
git clone https://github.com/jhojannsossa/TaskFlow.git
cd TaskFlow
code .
```

Si ya tienes el repositorio, abre directamente su carpeta principal en VS Code.

### 2. Crear y activar el entorno virtual de Python

Desde la **raíz de TaskFlow**, en Git Bash:

```bash
python -m venv .venv
source .venv/Scripts/activate
python -m pip install --upgrade pip
```

En **PowerShell**, la activación alternativa es:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Instalar dependencias del backend

Desde la **raíz** del repositorio:

```bash
python -m pip install -r backend/requirements.txt
python -m pip check
```

Si el archivo de requisitos cambia en el futuro, usa siempre la versión incluida en el repositorio.

### 4. Preparar PostgreSQL

1. Inicia el servicio PostgreSQL.
2. Abre pgAdmin 4 y conéctate al servidor local.
3. Crea una base de datos para TaskFlow con el nombre que corresponda a la configuración del proyecto.
4. Comprueba que el usuario de PostgreSQL tiene permisos para conectarse y crear o consultar las tablas necesarias.

La aplicación utiliza modelos relacionados con usuarios, listas, tareas, miembros, notificaciones, preferencias y registros de actividad.

### 5. Configurar variables de entorno

Si existe el archivo `backend/.env.example`, úsalo como plantilla:

```bash
cp backend/.env.example backend/.env
```

Abre `backend/.env` en VS Code y completa **las variables reales definidas por `backend/app/core/config.py`**. Los nombres exactos y los valores requeridos dependen de esa configuración; no sustituyas automáticamente los nombres por ejemplos de otros proyectos.

Entre los valores habituales están la conexión PostgreSQL y las claves de seguridad de la aplicación. Usa contraseñas y secretos propios, no los publiques y no subas `.env` a GitHub.

> **Importante:** comprueba `backend/app/core/config.py` y el contenido de `.env.example` antes de iniciar la API. Si el ejemplo no está actualizado, la configuración de `config.py` es la referencia del código.

### 6. Preparar el esquema de base de datos

Si el repositorio contiene una configuración de Alembic, aplica las migraciones existentes desde la raíz:

```bash
python -m alembic upgrade head
```

**Solo ejecuta este comando si `alembic.ini` y las migraciones están presentes y configuradas.** En caso contrario, utiliza el procedimiento de creación de tablas documentado en `docs/database.md` y en la configuración del backend. No ejecutes comandos de borrado de tablas en una base con datos importantes.

### 7. Iniciar FastAPI

Abre una terminal en la **raíz de TaskFlow** con el entorno virtual activado:

```bash
python -m uvicorn backend.app.main:app --reload
```

Direcciones habituales:

- API local: **http://127.0.0.1:8000**
- Documentación interactiva Swagger: **http://127.0.0.1:8000/docs**
- Especificación OpenAPI: **http://127.0.0.1:8000/openapi.json**

Deja esta terminal abierta mientras utilizas la aplicación.

### 8. Instalar y arrancar React

Abre una **segunda terminal**:

```bash
cd frontend
npm install
npm run dev
```

Accede a **http://localhost:5173** o a la dirección que Vite muestre en la terminal.

> **Error frecuente:** `npm error ENOENT ... TaskFlow/package.json` significa que ejecutaste `npm run dev` desde la raíz. En este proyecto debes entrar primero en `frontend/`.

### 9. Comprobar la instalación

1. Abre la interfaz en el navegador.
2. Registra un usuario o inicia sesión con una cuenta existente.
3. Crea una lista y una tarea.
4. Cambia el estado de la tarea.
5. Filtra por estado y por fecha límite.
6. Comprueba que el panel de estadísticas carga correctamente.

Si el frontend abre pero no aparecen datos, verifica que FastAPI sigue ejecutándose, que PostgreSQL está disponible y que la configuración de la URL de API del frontend coincide con la del backend.

<details>
<summary><strong>🛠️ Solución rápida de problemas</strong></summary>

| Problema | Qué revisar |
| --- | --- |
| `ENOENT package.json` | Ejecuta `npm run dev` dentro de `frontend/`. |
| `ModuleNotFoundError` | Activa `.venv` e instala `backend/requirements.txt`. |
| Error de conexión PostgreSQL | Servicio activo, nombre de base de datos, usuario, contraseña y puerto. |
| `Attribute "app" not found` | Comprueba que `backend/app/main.py` expone `app` y que ejecutas Uvicorn desde la raíz. |
| Error CORS o peticiones fallidas | Revisa la configuración del backend y la URL de API del frontend. |
| Puerto ocupado | Cierra el proceso anterior o utiliza el puerto indicado por la terminal. |

</details>

## 🧑‍💻 Guía de uso

<details>
<summary><strong>🔐 Registro e inicio de sesión</strong></summary>

1. Abre la página de TaskFlow.
2. Registra una cuenta o utiliza tus credenciales existentes.
3. Tras acceder, navega por las secciones disponibles desde el menú lateral.
4. Utiliza **Cerrar sesión** para finalizar el acceso.

</details>

<details>
<summary><strong>📝 Gestión de tareas</strong></summary>

1. Entra en **Mis tareas**.
2. Selecciona **Nueva tarea**.
3. Introduce título, descripción, lista, prioridad, estado y, si corresponde, fecha límite.
4. Guarda la tarea y comprueba su aparición en el listado.
5. Usa los controles disponibles para editar, cambiar el estado o eliminar tareas.
6. Filtra por **estado**, **fecha límite** o ambos; utiliza **Limpiar fecha** para restablecer ese filtro.

</details>

<details>
<summary><strong>👥 Listas compartidas</strong></summary>

1. Entra en **Mis listas** y crea una lista con visibilidad **Compartida**.
2. Desde la gestión de colaboradores, añade a un usuario registrado por su correo.
3. Asigna un rol de colaboración.
4. Comprueba el acceso desde la cuenta del colaborador.

**Limitación conocida:** el flujo de permisos de Lector requiere una corrección adicional para impedir la creación de tareas en listas compartidas. Consulta [TAS-31](https://cbbainboxbol.atlassian.net/browse/TAS-31).

</details>

## 🧪 Pruebas y validación

### Backend

Desde la raíz, con el entorno virtual activado:

```bash
python -m pytest backend/app/tests -v
```

Pruebas específicas utilizadas durante el desarrollo:

```bash
python -m pytest backend/app/tests/test_tasks.py backend/app/tests/test_lists.py -v
python -m pytest backend/app/tests/test_dashboard.py -v
```

**Evidencias históricas de desarrollo:** se registraron **99 pruebas backend aprobadas** en una ejecución general; posteriormente, **53 pruebas** de tareas/listas y **14 pruebas** del dashboard finalizaron correctamente en ejecuciones específicas. Estos resultados no sustituyen una nueva ejecución sobre cambios posteriores.

### Frontend

Desde `frontend/`:

```bash
npm run build
```

La compilación de Vite se verificó correctamente al incorporar el filtro por fecha límite. La advertencia de tamaño de algunos archivos JavaScript no bloqueó la compilación.

### Git y control de versiones

Se trabajó con ramas de funcionalidad, commits descriptivos y posterior integración en `dev`. Ejemplo documentado:

- `923033e` — `feat: add task due date filter`
- `305e210` — `merge: integrate task due date filter`

[Ver historial de commits](https://github.com/jhojannsossa/TaskFlow/commits/dev/)

## 📚 Documentación y recursos

- [Repositorio de TaskFlow](https://github.com/jhojannsossa/TaskFlow)
- [Documentación de requisitos](docs/requirements.md)
- [Diseño de base de datos](docs/database.md)
- [API interactiva local](http://127.0.0.1:8000/docs) — disponible solo cuando el backend está en ejecución
- [Tablero Jira / mejoras futuras](https://cbbainboxbol.atlassian.net/browse/TAS-31) — puede requerir acceso a Jira
- [Documentación Markdown de GitHub](https://docs.github.com/es/get-started/writing-on-github)

## 🔭 Mejoras a futuro

El proyecto académico ha finalizado su etapa de evaluación. Las siguientes líneas de mejora quedan registradas en **[TAS-31](https://cbbainboxbol.atlassian.net/browse/TAS-31)**:

- Reforzar y probar los permisos del rol Lector tanto en frontend como en API.
- Ampliar las pruebas integrales y de seguridad.
- Revisar la experiencia responsive en móvil y tablet.
- Completar la validación de notificaciones y sus preferencias.
- Actualizar los prototipos Figma y añadir capturas reales.
- Preparar y documentar un despliegue público cuando exista infraestructura disponible.

## 👨‍💻 Autor

**Jhojann José Sossa**  
Desarrollo web Full Stack · Proyecto académico 2026

- [GitHub](https://github.com/jhojannsossa)
- [Repositorio TaskFlow](https://github.com/jhojannsossa/TaskFlow)

---

<div align="center">

**TaskFlow · Proyecto académico Full Stack · 2026**

*React · FastAPI · PostgreSQL · GitHub*

</div>
