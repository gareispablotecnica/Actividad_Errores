# TP DE REPASO
"Hola chicos En este trabajo encontrarán un proyecto que implementa un CRUD (Crear, Leer, Actualizar y Eliminar) sobre la tabla Alumnos. Su tarea será revisar el código, identificar los errores y corregirlos para lograr que el sistema funcione correctamente.


## 📚 Datos del Curso:
Materia: Proyecto, Diseño e Implementación de Sistemas Computacionales
Carrera: Técnicatura en Programación - Informática Personal y Profesional
Institución: Técnica N°1
Curso: 6to 3ra
Taller: 6.8
Docente: Prof. Gareis Pablo


## Lenguajes Utilizados
- Node.js: Se encarga de manejar las peticiones, respuestas y lógica del backend.

- Express: Facilita la creación del servidor, las rutas (endpoints) y el manejo de middlewares.

- SQLite3: Base de datos liviana que guarda la información en un archivo local (db.db).

- bcrypt: Librería para encriptar contraseñas antes de guardarlas en la base de datos.

- dotenv: Permite usar variables de entorno desde un archivo .env.


## 📁 Estructura del Proyecto.
```
ACTIVIDAD_ERRORES/
│
├── 📂 BackEnd/
│ ├── 📂 Controllers/
│ │ └── VerTablaAlumno.Controller.js
│ ├── 📂 Routers/
│ │ └── VerTablaAlumno.Router.js
│ ├── 📂 Server/
│ │ ├── database.js
│ │ ├── escuela.db
│ │ └── .env
│ ├── app.js
│ ├── package.json
│ └── package-lock.json
│
├── 📂 FrontEnd/
│ ├── 📂 public/
│ │ └── index.html
│ ├── 📂 src/
│ │ ├── 📂 Components/
│ │ ├── 📂 assets/
│ │ ├── App.jsx
│ │ ├── Global.css
│ │ └── main.jsx
│ ├── package.json
│ ├── vite.config.js
│ └── README.md
│
└── README.md

```