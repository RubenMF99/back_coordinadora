# Coordinadora – Backend API

Backend para el reto técnico, construido con Node.js + TypeScript, siguiendo Clean Architecture, usando PostgreSQL, Redis, JWT, Swagger y tests con Jest.

## 📋 Requisitos
 Tener instalado:

* Node.js v18 o superior
* Docker Desktop (con WSL2 habilitado en Windows)
* Git

Verificar versiones:
node -v
npm -v
docker -v

## Stack Tecnológico

* Backend: Express + TypeScript
* Arquitectura: Clean Architecture
* Base de datos: PostgreSQL (Docker)
* Cache: Redis (Docker)
* Auth: JWT
* Documentación: Swagger
* Tests: Jest (unitarios)
---

## Instalación del proyecto
### Clonar el repositorio

bash
git clone [https://github.com/RubenMF99/back_coordinadora.git]
cd back_coordinadora
---

## Instalar dependencias
npm install

## Levantar servicios con Docker

El proyecto utiliza PostgreSQL y Redis mediante Docker.

###  Levantar contenedores

Desde la raíz del proyecto:
docker compose up -d
Verificar que estén corriendo:
docker ps

se debe ver:
* coordinadora-postgres
* coordinadora-redis

---

## ⚙️ Variables de entorno

Crear un archivo .env en  src/config, se incluye config en adjunto del proyecto:

env
# Server
PORT=4000

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=<password> //Generalmente postgres
DB_NAME=coordinadora

# Redis
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# JWT
JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=1d
---

## 🗄️ Inicializar base de datos

Conéctate a PostgreSQL  usando:

* Host: localhost
* Port: 5433
* User: postgres
* Password: postgres
* Database: coordinadora

Ejecuta el script SQL del proyecto para crear:

* Schema
* Tablas
* Índices

> El script se encuentra en el zip adjunto.

---

## ▶️ Ejecutar el proyecto

### Modo desarrollo
npm run dev


Salida esperada:
Base de datos conectada correctamente
Servidor corriendo en puerto: 4000

---

## 📚 Documentación Swagger

Una vez el servidor esté corriendo, accede a:
http://localhost:4000/api/docs

Desde allí puedes probar:
* Registro
* Login
* Cotización de envíos
* Historico y cambio de estado

---

## Ejecutar tests

Tests unitarios (Jest):
npm test
Modo watch:
npm run test:watch

Para ejecutar test de integracion es necesario tener una BD para test:
npm run test:integration
DB_NAME = 'coordinadora_test';
DB_HOST = 'localhost';
DB_PORT = '5433';
DB_USER = 'postgres';
DB_PASSWORD = 'postgres';
JWT_SECRET = 'test_secret';

## 🔐 Flujo básico de uso

1) Registrar usuario → /api/auth/register
2) Login → /api/auth/login
3) Copiar JWT
4) Cotizar envío → /api/quotations/quote

---

## 📦 Notas importantes
* El precio *siempre se calcula en backend*, nunca viene del cliente.
* Todos los endpoints de negocio están protegidos con JWT.

---

## 🧠 Arquitectura (resumen)

Controller → Middleware → UseCase → Repository → Database


* *Controller:* HTTP / Express
* *Use Case:* reglas de negocio
* *Domain:* entidades y errores
* *Infrastructure:* DB, Redis, JWT

---

## 🚀 Próximos pasos

* HU3 – Crear orden de envío
* HU4 – Tracking en tiempo real (WebSocket)
* Tests de integración

---

## Autor - Ruben Martinez

Reto técnico – Sistema de cotización y envíos
