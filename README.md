# API de Autenticación y Usuarios

## Endpoints de Autenticación

### Registro de Usuario (Sign Up)
```http
POST /auth/signup
```

**Request Body:**
```json
{
    "correo": "string",
    "contraseña": "string"
}
```

**Respuesta Exitosa (200):**
```json
{
    "id": "number",
    "status": "success"
}
```

**Respuesta Error (400):**
```json
{
    "msg": "El correo ya está registrado"
}
```

### Inicio de Sesión (Login)
```http
POST /auth/login
```

**Request Body:**
```json
{
    "correo": "string",
    "contraseña": "string"
}
```

**Respuesta Exitosa (200):**
```json
{
    "code": 200,
    "status": "success",
    "token_value": "string"
}
```

**Respuesta Error (400):**
```json
{
    "code": 400,
    "status": "failure"
}
```
o
```json
{
    "msg": "Usuario invalido"
}
```

### Cierre de Sesión (Logout)
```http
POST /auth/logout
```

**Respuesta Exitosa (200):**
```json
{
    "code": 200,
    "status": "success",
    "message": "Logged out successfully"
}
```

**Respuesta Error (500):**
```json
{
    "msg": "Ocurrió un error durante el logout"
}
```

## Endpoints de Usuarios

### Obtener Usuarios
```http
POST /getUsers
```

**Request Body:**
```json
{
    "number_limit": "number"
}
```

**Query Params:**
- `page`: número de página (default: 1)

**Respuesta Exitosa (200):**
```json
{
    "total": "number",
    "users": "array",
    "page": "number",
    "pages": "number"
}
```

### Obtener Usuario por ID
```http
GET /getUser/:id
```

**Respuesta Exitosa (200):**
```json
{
    "user": "object"
}
```

**Respuesta Error (404):**
```json
{
    "msg": "User with id {id} not found"
}
```

### Obtener Usuario por Documento
```http
GET /getUserByID/:sequence
```

**Respuesta Exitosa (200):**
```json
{
    "users": "array"
}
```

### Obtener Usuarios por Mes
```http
GET /getUsersByMonth/:month
```

### Obtener Usuarios por Mes (V2)
```http
GET /getUsersByMonthV2/:year/:month
```

### Obtener Usuarios por Rango de Fechas
```http
GET /getUsersByDateRange/:startYear/:startMonth/:startDay/:endYear/:endMonth/:endDay
```

### Obtener Usuarios por Rango de Fechas (V2)
```http
GET /getUsersByDateRangeV2/:limit/:page/:year1/:month1/:day1/:year2/:month2/:day2/:timezone
```

### Obtener Usuario Combinado
```http
GET /getCombinedUser/:dni
```

### Agregar Usuario
```http
POST /addUser
```

**Request Body:**
```json
{
    "empresa_id": "number",
    "nombre": "string",
    "email": "string",
    "tipo_documento": "string",
    "nro_documento": "string"
}
```

### Obtener Usuarios por Fecha
```http
GET /getUsersByDate/:date
```

### Obtener Usuarios Combinados
```http
GET /getCombinedUsers/:limit
```

### Obtener Usuarios Combinados Paginados
```http
GET /getCombinedUsersPaginated/:limit/:page
```

### Verificar Usuario en Lista Prohibida
```http
POST /checkProblemGambling
```

**Request Body:**
```json
{
    "nro_documento": "string"
}
```

### Agregar Usuario Baneado
```http
POST /addBannedUser
```

**Request Body:**
```json
{
    "empresa_id": "number",
    "nombre": "string",
    "tipo_documento": "string",
    "nro_documento": "string"
}
```

### Obtener Usuarios Baneados
```http
POST /getUsersBanned
```

**Request Body:**
```json
{
    "number_limit": "number"
}
```

### Obtener Usuario Baneado por ID
```http
GET /getUsersBannedByID/:sequence
```

### Obtener Usuarios Baneados por Mes
```http
GET /getUsersBannedByMonth/:month
```

### Actualizar Usuario
```http
PUT /updateUser/:id
```

**Request Body:**
```json
{
    "email": "string",
    "nro_documento": "string"
    // otros campos opcionales
}
```

## Notas Importantes

1. **Autenticación**: 
   - El sistema utiliza autenticación basada en tokens (JWT)
   - El token recibido en el login debe ser incluido en las cabeceras de las peticiones subsiguientes
   - El token debe ser removido del almacenamiento del cliente al hacer logout

2. **Seguridad**:
   - Las contraseñas son hasheadas antes de ser almacenadas
   - Los datos sensibles son encriptados
   - Se utiliza AWS Lambda para operaciones de encriptación/desencriptación

3. **Manejo de Errores**:
   - Los errores del servidor retornan código 500
   - Los errores de validación o autenticación retornan código 400
   - Cada respuesta de error incluye un mensaje descriptivo

4. **Formato de Datos**:
   - Todas las peticiones y respuestas utilizan formato JSON
   - Los campos de fecha se manejan en formato UTC
   - Las respuestas exitosas incluyen siempre un campo "status" con valor "success"

5. **Paginación**:
   - Varios endpoints soportan paginación mediante los parámetros `limit` y `page`
   - El parámetro `page` comienza en 1
   - Las respuestas incluyen el total de registros y el número total de páginas

6. **Fechas**:
   - Los endpoints que manejan fechas aceptan parámetros separados para año, mes y día
   - El endpoint V2 de rango de fechas incluye soporte para zonas horarias
   - El formato de fecha para `/getUsersByDate` es "YYYY-MM-DD" 