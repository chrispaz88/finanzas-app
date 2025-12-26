# Guía de Despliegue en Firebase

## Requisitos Previos

- ✅ Proyecto Firebase creado
- ✅ Archivo `.env` configurado con credenciales
- ✅ Firebase CLI instalado (`npm install -g firebase-tools`)

## Pasos para Desplegar

### 1. Iniciar sesión en Firebase

```bash
firebase login
```

Se abrirá tu navegador para autenticarte con Google.

### 2. Inicializar Firebase en el proyecto

```bash
firebase init
```

**Seleccionar:**
- ✅ Firestore
- ✅ Hosting

**Configuración de Firestore:**
- Archivo de reglas: `firestore.rules` (ya existe)
- Archivo de índices: `firestore.indexes.json` (presiona Enter)

**Configuración de Hosting:**
- Public directory: `dist`
- Configure as single-page app: `Yes`
- Set up automatic builds with GitHub: `No`
- File dist/index.html already exists. Overwrite: `No`

### 3. Compilar la aplicación

```bash
npm run build
```

Esto creará la carpeta `dist/` con los archivos optimizados.

### 4. Desplegar

**Desplegar todo (hosting + reglas):**
```bash
firebase deploy
```

**Solo hosting:**
```bash
firebase deploy --only hosting
```

**Solo reglas de seguridad:**
```bash
firebase deploy --only firestore:rules
```

### 5. Ver tu aplicación

Después del despliegue, Firebase te dará una URL como:
```
https://tu-proyecto-id.web.app
```

O

```
https://tu-proyecto-id.firebaseapp.com
```

## Comandos Útiles

```bash
# Ver proyectos
firebase projects:list

# Cambiar de proyecto
firebase use <proyecto-id>

# Probar localmente antes de desplegar
firebase serve

# Ver logs de hosting
firebase hosting:channel:list

# Ver estado del despliegue
firebase deploy --only hosting --dry-run
```

## Actualizar la Aplicación

1. Hacer cambios en el código
2. Compilar: `npm run build`
3. Desplegar: `firebase deploy --only hosting`

## Configurar Dominio Personalizado (Opcional)

1. Ve a Firebase Console > Hosting
2. Click en "Add custom domain"
3. Sigue las instrucciones para configurar DNS

## Solución de Problemas

### Error: "Failed to load resource"
- Verifica que las credenciales en `.env` sean correctas
- Asegúrate de que Firebase Hosting esté habilitado

### Error de reglas de Firestore
```bash
firebase deploy --only firestore:rules
```

### La app no carga después del despliegue
- Verifica la consola del navegador (F12)
- Asegúrate de que las variables de entorno estén correctamente configuradas en `.env`
- Recuerda que las variables deben tener el prefijo `VITE_`

### Cache del navegador
Si no ves los cambios:
- Abre el sitio en modo incógnito
- O limpia el cache del navegador (Ctrl+Shift+Del)

## Monitoreo y Analytics (Opcional)

Puedes agregar Google Analytics a tu proyecto Firebase para monitorear el uso.

## Seguridad

⚠️ **IMPORTANTE:**
- Las reglas de seguridad ya están configuradas en `firestore.rules`
- Solo usuarios autenticados pueden acceder a sus propios datos
- Revisa las reglas en Firebase Console > Firestore Database > Rules
