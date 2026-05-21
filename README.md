# HabitQuest Backend API 🎮

Backend REST API para HabitQuest, app móvil Android de gestión de hábitos con gamificación RPG.

## Stack
- **Runtime:** Node.js + TypeScript
- **Framework:** Express.js
- **Base de datos:** PostgreSQL
- **ORM:** Prisma
- **Auth:** JWT + bcrypt
- **Validación:** Zod

## Setup rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
# Edita .env con tus credenciales de PostgreSQL
```

### 3. Crear la base de datos
```bash
# En PostgreSQL:
CREATE DATABASE habitquest_db;
```

### 4. Ejecutar migraciones
```bash
npm run prisma:migrate
npm run prisma:generate
```

### 5. Iniciar servidor
```bash
npm run dev      # Desarrollo
npm run build    # Compilar
npm start        # Producción
```

## Endpoints principales

| Método | Ruta | Descripción | HU |
|--------|------|-------------|-----|
| POST | /api/auth/register | Registrar usuario | HU1 |
| POST | /api/auth/login | Iniciar sesión | HU2 |
| GET | /api/users/profile | Ver perfil | HU3 |
| PUT | /api/users/profile | Editar perfil | HU3 |
| GET | /api/habits | Listar hábitos | HU4 |
| POST | /api/habits | Crear hábito | HU4 |
| PUT | /api/habits/:id | Editar hábito | HU5 |
| DELETE | /api/habits/:id | Eliminar hábito | HU6 |
| POST | /api/progress/habits/:id/complete | Completar hábito + XP | HU7/HU8 |
| GET | /api/progress | Ver progreso/nivel | HU9 |
| GET | /api/stats | Estadísticas generales | HU10 |
| GET | /api/stats/weekly | Historial semanal | RF16 |
| GET | /api/users | Listar usuarios (Admin) | RF4 |

## Estructura
```
src/
├── config/         # DB, JWT, ENV
├── controllers/    # Lógica HTTP
├── middlewares/    # Auth, validación, errores
├── routes/         # Definición de endpoints
├── services/       # Lógica de negocio
├── types/          # Tipos TypeScript compartidos
└── utils/          # Response, logger, errores
```
