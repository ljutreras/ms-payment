# BE-PAYMENT-METHOD - Node.js, Express, TypeScript (Clean Architecture)

## 📖 Descripción

Este microservicio utiliza **Node.js**, **Express** y **TypeScript**, diseñado siguiendo los principios de la **Clean Architecture**. Es ideal para integracion de medios de pago que requieren una estructura escalable, fácil de mantener y con separación clara de responsabilidades.

## 🛠️ Características

- **Clean Architecture**: Organización modular con capas bien definidas.
- **TypeScript**: Tipado estático para código robusto y mantenible.
- **Express**: Framework minimalista para la construcción de APIs rápidas y flexibles.
- **Inyección de Dependencias**: Configuración basada en contenedores de servicios.
- **Soporte para Unit Tests**: Fácil integración con frameworks de pruebas.
- **Eslint y Prettier**: Para mantener el estilo y la calidad del código.

---

## 📂 Estructura del Proyecto

```
src/
    app/
    ├── config/                 # Configuraciones de variables de entorno
    ├── controllers/            # Controladores de los casos de uso
    ├── dependency-injection/   # Inyección de dependencias de cada entidad
    ├── middlewares/            # Utilización de colas de trabajo
    ├── routes/                 # Rutas de endpoints
    ├── server/                 # Instancia de index.ts

    context/
    ├── application/      # Casos de uso (lógica de negocio)
    ├── domain/           # Entidades y repositorios (contratos)
    ├── infrastructure/   # Adaptadores, controladores y frameworks externos
    │   ├── repository/  # Controladores Express
    │   ├── class/           # Conexiones y repositorios para la base de datos
    ├── shared/           # Utilidades y configuraciones comunes

    test/
    ├── app/
    ├── features/           
        ├── folders/            # Carpetas contenedoras de escenarios en cucumber
        ├── step_definitions/   # Definición de pasos para los archivos cucumber
```

---

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone git@github.com:In-House-Company-Chile/be-payment-method.git
cd be-payment-method
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto y añadir las siguientes variables:

```
PORT=5001
FLOW_API_KEY=
FLOW_SECRET_KEY=
FLOW_URL_RETURN=
FLOW_HOST_URL=
```

### 4. Ejecutar el proyecto

#### Modo desarrollo
```bash
npm run dev
```

#### Modo producción
```bash
npm run prod
```

---

## 🔧 Scripts Disponibles

- `npm run dev`: Inicia la aplicación en modo desarrollo con **nodemon**.
- `npm run build`: Transpila el código TypeScript a JavaScript.
- `npm start`: Inicia la aplicación con el código compilado.
- `npm run eslint`: Ejecuta **ESLint** para analizar el código.
- `npm run prod`: Ejecuta el script build y start.

---

## 🔍 Ejemplo de Rutas

### GET `/health`

**Descripción**: Ruta para verificar que el servidor está funcionando.

**Respuesta:**
```json
{
    "data": {
        "status": "UP",
        "version": "1.0.0"
    }
}
```

---

¡Que tengas buen código! 🚀