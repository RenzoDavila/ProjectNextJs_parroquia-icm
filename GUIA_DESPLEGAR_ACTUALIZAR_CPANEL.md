# 🚀 Guía de Despliegue — Parroquia ICM en cPanel

> Sigue esta guía **paso a paso** cada vez que necesites actualizar la web en producción.
> ⚠️ Ejecuta los bloques en orden y espera a que cada uno termine. No pegues toda la guía de una vez.

## Qué incluye esta actualización

- El ZIP debe generarse desde el código actual del proyecto. Así incluye las correcciones recientes del administrador, galería, reservas, horarios, sliders y reproductor.
- La única migración de base de datos requerida por estos cambios es `database/migrations/20261223_welcome_slides_image_url.sql`, para permitir una imagen por slide. Haz una copia de seguridad de la BD antes de ejecutarla.
- La música y el fondo general del slider usan la tabla `site_config` existente; no requieren otra migración.
- Después del despliegue, configura una imagen distinta para cada slide desde **Administración → Contenido de Páginas**. El despliegue no asigna imágenes automáticamente.

---

## 📦 FASE 1: Compilar en tu PC

Abre **PowerShell** en la carpeta del proyecto y ejecuta **cada comando por separado**, esperando a que termine antes de ejecutar el siguiente:

Verifica que tienes Node.js 20.9 o superior:

```powershell
node --version
```

Si cambiaste `package.json` o `package-lock.json`, restaura las dependencias antes de compilar:

```powershell
npm ci
```

Antes de compilar, detén cualquier servidor local iniciado con `npm start` o `npm run dev` (pulsa `Ctrl+C` en la terminal donde está corriendo). En Windows, un servidor activo puede bloquear `.next\standalone` y hacer fallar el build con `EBUSY`.

### Paso 1.1 — Compilar el proyecto

```powershell
$env:JWT_SECRET='build-time-placeholder'; $env:NODE_ENV='production'; npm run build
```

⏳ Espera a que termine (puede tardar 1-2 minutos). Debe decir `✓ Generating static pages`.

> ⚠️ `build-time-placeholder` solo permite compilar. **No es la clave de ejecución** y no debe usarse para iniciar sesión en producción.

### Paso 1.2 — Verificar assets del standalone

```powershell
Test-Path ".next\standalone\public"
```

```powershell
Test-Path ".next\standalone\.next\static"
```

> El comando `postbuild` copia automáticamente `public` y `.next\static` al standalone. Ambos comandos deben devolver `True`.
>
> ⚠️ El servidor y `.next\static` deben pertenecer al mismo build. Sube el ZIP completo y reinicia la aplicación después de cada despliegue; no reemplaces archivos de `.next` mientras `next start` sigue ejecutándose.
>
> No sustituyas los archivos persistentes de producción en `public_html/uploads` por los de tu PC. Las imágenes subidas se conservan allí y se enlazan desde la aplicación.

### Paso 1.3 — Crear el ZIP

```powershell
Compress-Archive -Path ".next\standalone\*" -DestinationPath "update.zip" -Force
```

### Paso 1.4 — Verificar que se creó

```powershell
Get-Item "update.zip" | Select-Object Name, @{N='MB';E={[math]::Round($_.Length/1MB,1)}}
```

✅ Deberías ver algo como: `update.zip — 14.1 MB`

> ⚠️ **Si el build falla** con error de `JWT_SECRET`: asegúrate de haber ejecutado el paso 1.1 completo (incluye `$env:JWT_SECRET=...`).

---

## ☁️ FASE 2: Subir el ZIP al servidor

### Dónde subir:

El ZIP debe quedar en la carpeta **`ProjectNextJs_parroquia-icm`** (NO en `public_html`).

### Cómo subir:

1. Abre tu navegador → **cPanel** → **Administrador de Archivos**
2. En el **panel izquierdo**, haz clic en la carpeta **`ProjectNextJs_parroquia-icm`** para entrar
3. Verifica que estás dentro (la barra de ruta debe mostrar: `ProjectNextJs_parroquia-icm`)
4. Haz clic en **"⬆ Cargar"** (en la barra superior)
5. Arrastra o selecciona el archivo `update.zip` desde tu PC:
   ```
   d:\DESARROLLO\Parroquia\ProjectNextJs_parroquia-icm\update.zip
   ```
6. **Espera a que termine** (barra al 100%, ~14 MB)

> ⚠️ **MUY IMPORTANTE:** Si por error lo subiste a `public_html` u otra carpeta, muévelo con la terminal:
>
> ```bash
> mv /home/corazon2/public_html/update.zip /home/corazon2/ProjectNextJs_parroquia-icm/
> ```

---

## 🖥️ FASE 3: Instalar en el servidor

Abre **cPanel → Terminal** y ejecuta estos comandos **UNO POR UNO**.
**No copies varios comandos a la vez.** Espera a que cada uno termine antes de ejecutar el siguiente.

---

### Paso 3.1 — Entrar a la carpeta del proyecto

```bash
cd /home/corazon2/ProjectNextJs_parroquia-icm
```

---

### Paso 3.2 — Verificar que el ZIP está aquí

```bash
ls -la update.zip
```

✅ Debe mostrar el archivo `update.zip` con su tamaño (~14 MB).

❌ Si dice `No such file or directory`: el ZIP no se subió o está en otra carpeta. Vuelve a la Fase 2.

---

### Paso 3.3 — Borrar la versión vieja

Antes de reemplazar `public`, conserva cualquier carpeta de cargas que no sea un enlace simbólico:

```bash
mkdir -p /home/corazon2/public_html/uploads
if [ -d public/uploads ] && [ ! -L public/uploads ]; then cp -an public/uploads/. /home/corazon2/public_html/uploads/; fi
```

El `-n` evita reemplazar archivos existentes. Si el destino ya era un enlace a `public_html/uploads`, no hay nada que copiar.

```bash
rm -rf .next node_modules public server.js package.json package-lock.json src database scripts
```

> ℹ️ Esto NO borra `.env.production` ni `update.zip`.

---

### Paso 3.4 — ⭐ Descomprimir el ZIP (NO SALTAR ESTE PASO)

```bash
unzip update.zip
```

⏳ Espera a que termine. Deberías ver **muchos archivos** descomprimiéndose en la terminal.

✅ Al terminar, verifica que se extrajo correctamente:

```bash
ls server.js public/
```

Debe mostrar `server.js` y el contenido de la carpeta `public/` (imágenes, logos, etc.).

❌ Si `server.js` no aparece, algo salió mal con el ZIP. Vuelve a la Fase 1.

---

### Paso 3.5 — Agregar el campo de imagen a los slides

Desde tu copia local del repositorio, abre `database/migrations/20261223_welcome_slides_image_url.sql`. El ZIP de standalone no incluye necesariamente la carpeta `database`. En phpPgAdmin, selecciona la base de producción y ejecuta todo el SQL **una vez**, después de hacer una copia de seguridad y antes de reiniciar la aplicación. Agrega `image_url` y crea slides iniciales solo si faltan; es seguro volver a ejecutarla.

---

### Paso 3.6 — Corregir permisos

```bash
chmod 755 /home/corazon2/ProjectNextJs_parroquia-icm
```

No apliques `chmod -R 755` a toda la aplicación: no es necesario y deja archivos de configuración legibles por otros usuarios. Si mantienes `.env.production`, limita sus permisos:

```bash
if [ -f .env.production ]; then chmod 600 .env.production; fi
```

---

### Paso 3.7 — Recrear enlace a imágenes subidas

```bash
cd /home/corazon2/ProjectNextJs_parroquia-icm
mkdir -p /home/corazon2/public_html/uploads
if [ -L public/uploads ]; then rm public/uploads; fi
if [ -d public/uploads ]; then cp -an public/uploads/. /home/corazon2/public_html/uploads/; rm -rf public/uploads; fi
ln -s /home/corazon2/public_html/uploads public/uploads
```

Este paso conserva las fotos existentes y vuelve a enlazar el almacenamiento persistente. No borres `public_html/uploads`.

✅ Verifica que funciona:

```bash
ls -la public/uploads/
```

Debe mostrar carpetas como `banners` y `team`.

---

### Paso 3.8 — Limpiar el ZIP

```bash
rm update.zip
```

---

## 🔄 FASE 4: Reiniciar la aplicación

Antes de reiniciar, revisa en **cPanel → Setup Node.js App → Environment variables**:

- Node.js **20.9 o superior** y archivo de inicio `server.js`.
- `JWT_SECRET`: un secreto aleatorio y privado. Puedes generarlo en tu PC con `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64url'))"` y copiarlo directamente a cPanel. Nunca uses `build-time-placeholder` en producción.
- Conexión a PostgreSQL: `DATABASE_URL` o las variables `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`.
- `DB_SSL`: usa `true` solo si el proveedor de PostgreSQL requiere SSL; de lo contrario, usa `false`.
- `UPLOAD_DIR`: opcional. Si lo defines, usa `/home/corazon2/public_html/uploads`; si lo omites, la aplicación utiliza esa ruta por defecto en este servidor.

No publiques ni guardes estos valores en el repositorio. Reinicia la aplicación después de cambiar variables.

1. Ve a **cPanel → Setup Node.js App**
2. Busca tu aplicación en la lista
3. Haz clic en el botón azul **RESTART**

---

## ✅ FASE 5: Verificar

Abre en tu navegador (espera unos segundos después del restart):

| Qué verificar    | URL                                                                     |
| ---------------- | ----------------------------------------------------------------------- |
| Página principal | https://www.corazondemariaarequipa.com                                  |
| API de banners   | https://www.corazondemariaarequipa.com/api/banners                      |
| Configuración pública | https://www.corazondemariaarequipa.com/api/site-settings            |
| Panel admin      | https://www.corazondemariaarequipa.com/admin/login                      |
| Contenido de páginas | https://www.corazondemariaarequipa.com/admin/pages-content           |

Entra al administrador y prueba guardar una imagen de slide y la URL de música. Luego revisa la página principal y confirma que cada slide muestra su imagen y que el reproductor carga. Para comprobar una foto subida, abre su URL completa (incluido el nombre del archivo).

### Prueba rápida desde la terminal (opcional, solo si la aplicación está detenida):

```bash
/home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node server.js
```

Debe mostrar `> Server listening at http://localhost:3000 as production`. Para con `Ctrl+C`.

---

## 🔧 Solución de Problemas

| Problema                                        | Causa                                 | Solución                                                                                             |
| ----------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Error 500** en la web                         | Revisar logs de Node, variables de entorno y permisos de lectura | Confirma que el proceso pueda leer los archivos y que `JWT_SECRET` y PostgreSQL estén configurados |
| **Build falla con `EBUSY` en `.next\standalone`** | Un proceso local mantiene bloqueados los archivos | Detén `npm start`/`npm run dev` con `Ctrl+C`, vuelve a ejecutar el build y luego crea el ZIP |
| **500 al cargar `/_next/static/chunks/*.js`**   | Build reemplazado sin reiniciar el proceso o ZIP incompleto | Sube el ZIP completo generado en un mismo build, reinicia la aplicación y recarga la página |
| **Login devuelve error 500**                    | `JWT_SECRET` no está disponible en ejecución | Configura `JWT_SECRET` en Setup Node.js App o en `.env.production`; no uses el placeholder de compilación |
| **Sin estilos / CSS roto**                      | No se copió `.next/static`            | Repetir paso 1.2 de la Fase 1 y resubir                                                             |
| **Banners/fotos no cargan**                     | Falta el enlace a cargas persistentes o `UPLOAD_DIR` apunta a otra ruta | Revisa que `public/uploads` enlace a `/home/corazon2/public_html/uploads` y que el proceso pueda leer/escribir allí |
| **API devuelve error**                          | PostgreSQL no conecta o el modo SSL no coincide con el proveedor | Revisa `DATABASE_URL` o las variables `DB_*` y configura `DB_SSL` según el proveedor |
| **Build falla con JWT_SECRET**                  | Variable no definida                  | Ejecutar `$env:JWT_SECRET='placeholder'` antes del build                                             |
| **`unzip: cannot find update.zip`**             | ZIP subido en carpeta equivocada      | Moverlo: `mv /home/corazon2/public_html/update.zip /home/corazon2/ProjectNextJs_parroquia-icm/`      |
| **`ln: No such file or directory`**             | Se saltó el paso 3.4 (unzip)          | Ejecutar `unzip update.zip` primero (paso 3.4)                                                       |
| **`node: command not found`**                   | Node no está en PATH del servidor     | Usar ruta completa: `/home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node`                |
| **`Cannot find module 'next'`**                 | ZIP incompleto o archivo de inicio incorrecto | Reconstruye el ZIP desde `.next/standalone` y confirma que `server.js` y `node_modules` quedaron en la raíz de la aplicación |
| **`EADDRINUSE`** al probar manual               | La app de Passenger ya está corriendo | Normal, hacer la prueba vía navegador                                                                |
| **Login "Credenciales inválidas"**              | Credenciales incorrectas o cuenta no configurada | Usa la cuenta de producción correcta; si no tienes acceso, sigue un procedimiento seguro de restablecimiento |

---

## 🔐 Acceso al administrador

La guía no debe guardar correos, contraseñas ni hashes de producción. Inicia sesión con la cuenta que ya configuraste y administra las demás cuentas desde **Administración → Usuarios**. Si pierdes el acceso, restablécelo mediante un procedimiento seguro con acceso autorizado a la base de datos y cambia la contraseña al volver a entrar. No reutilices claves de ejemplo ni compartas el hash generado.

---

## 📋 Resumen Express

> Usa este resumen solo si ya conoces el proceso. Para la primera actualización, sigue todas las fases anteriores y conserva una copia de seguridad de la base de datos y las cargas existentes.

### En tu PC (PowerShell)

```powershell
$env:JWT_SECRET='build-time-placeholder'; npm run build
```

```powershell
Test-Path ".next\standalone\public"; Test-Path ".next\standalone\.next\static"
```

```powershell
Compress-Archive -Path ".next\standalone\*" -DestinationPath "update.zip" -Force
```

Sube `update.zip` a `/home/corazon2/ProjectNextJs_parroquia-icm/`. En cPanel, haz copia de seguridad de la base de datos y las cargas, ejecuta la migración de slides desde el repositorio local, conserva `public_html/uploads`, reemplaza los archivos de la aplicación, vuelve a crear el enlace simbólico y reinicia desde **Setup Node.js App**. Después verifica la portada, `/api/site-settings`, el login y la pestaña **Contenido de Páginas**.