# 🚀 Guía de Despliegue — Parroquia ICM en cPanel

> Sigue esta guía **paso a paso** cada vez que necesites actualizar la web en producción.
> ⚠️ **Ejecuta cada comando individualmente, uno por uno. NO los copies todos juntos.**

---

## 📦 FASE 1: Compilar en tu PC

Abre **PowerShell** en la carpeta del proyecto y ejecuta **cada comando por separado**, esperando a que termine antes de ejecutar el siguiente:

### Paso 1.1 — Compilar el proyecto

```powershell
$env:JWT_SECRET='build-time-placeholder'; $env:NODE_ENV='production'; npm run build
```

⏳ Espera a que termine (puede tardar 1-2 minutos). Debe decir `✓ Generating static pages`.

### Paso 1.2 — Copiar archivos estáticos al standalone

```powershell
Copy-Item -Recurse -Force "public" ".next\standalone\public"
```

```powershell
Copy-Item -Recurse -Force ".next\static" ".next\standalone\.next\static"
```

> ⚠️ **SIN ESTO no habrá estilos CSS en la web.**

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

### Paso 3.5 — Corregir permisos

```bash
chmod -R 755 /home/corazon2/ProjectNextJs_parroquia-icm/
```

> ⚠️ **OBLIGATORIO** — sin esto tendrás Error 500.

---

### Paso 3.6 — Recrear enlace a imágenes subidas

```bash
ln -s /home/corazon2/public_html/uploads /home/corazon2/ProjectNextJs_parroquia-icm/public/uploads
```

> ⚠️ **OBLIGATORIO** — sin esto no se verán banners ni fotos subidas.

✅ Verifica que funciona:

```bash
ls -la public/uploads/
```

Debe mostrar carpetas como `banners` y `team`.

---

### Paso 3.7 — Limpiar el ZIP

```bash
rm update.zip
```

---

## 🔄 FASE 4: Reiniciar la aplicación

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
| Panel admin      | https://www.corazondemariaarequipa.com/admin/login                      |
| Imagen de prueba | https://www.corazondemariaarequipa.com/uploads/banners/ (algún archivo) |

### Prueba rápida desde la terminal (opcional):

```bash
/home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node server.js
```

Debe mostrar `> Server listening at http://localhost:3000 as production`. Para con `Ctrl+C`.

---

## 🔧 Solución de Problemas

| Problema                                        | Causa                                 | Solución                                                                                             |
| ----------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| **Error 500** en la web                         | Permisos incorrectos                  | `chmod -R 755 /home/corazon2/ProjectNextJs_parroquia-icm/`                                           |
| **Sin estilos / CSS roto**                      | No se copió `.next/static`            | Repetir paso 1.2 de la Fase 1 y resubir                                                             |
| **Banners/fotos no cargan**                     | Falta symlink de uploads              | `ln -s /home/corazon2/public_html/uploads /home/corazon2/ProjectNextJs_parroquia-icm/public/uploads` |
| **API devuelve error**                          | BD no conecta (SSL forzado u otro)    | Verificar `.env.production` tiene `DB_SSL=false`                                                     |
| **Build falla con JWT_SECRET**                  | Variable no definida                  | Ejecutar `$env:JWT_SECRET='placeholder'` antes del build                                             |
| **`unzip: cannot find update.zip`**             | ZIP subido en carpeta equivocada      | Moverlo: `mv /home/corazon2/public_html/update.zip /home/corazon2/ProjectNextJs_parroquia-icm/`      |
| **`ln: No such file or directory`**             | Se saltó el paso 3.4 (unzip)          | Ejecutar `unzip update.zip` primero (paso 3.4)                                                       |
| **`node: command not found`**                   | Node no está en PATH del servidor     | Usar ruta completa: `/home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node`                |
| **`Cannot find module 'next'`**                 | Permisos en node_modules              | `chmod -R 755 node_modules/`                                                                         |
| **`EADDRINUSE`** al probar manual               | La app de Passenger ya está corriendo | Normal, hacer la prueba vía navegador                                                                |
| **Login "Credenciales inválidas"**              | Hash de contraseña no coincide        | Seguir la sección "Crear/Resetear Usuario Admin" más abajo                                           |

---

## 🔑 Crear o Resetear Usuario Admin (solo primera vez o si olvidas la contraseña)

### Paso 1: Generar el hash de la contraseña en tu PC

Abre **PowerShell** en la carpeta del proyecto:

```powershell
node -e "const bcrypt = require('bcryptjs'); console.log(bcrypt.hashSync('TU_CONTRASEÑA_AQUI', 10));"
```

Esto imprime algo como: `$2b$10$mRwwOH9gMYa...` — cópialo.

### Paso 2: Crear o actualizar el usuario en producción

Abre la **terminal de cPanel** y ejecuta el siguiente comando, reemplazando `HASH_GENERADO` con el hash del paso anterior:

**Si es la primera vez** (crear usuario nuevo):

```bash
cd /home/corazon2/ProjectNextJs_parroquia-icm && /home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node -e "
require('./node_modules/@next/env').loadEnvConfig('.');
const { Pool } = require('./node_modules/pg');
const pool = new Pool({ host: process.env.DB_HOST, port: parseInt(process.env.DB_PORT||'5432'), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
pool.query('INSERT INTO admin_users (name, email, password_hash) VALUES (\$1, \$2, \$3) ON CONFLICT (email) DO UPDATE SET password_hash = \$3', ['Administrador', 'admin@parroquiaicm.com', 'HASH_GENERADO']).then(r => {
  console.log('Usuario creado/actualizado:', r.rowCount, 'fila(s)');
  pool.end();
}).catch(e => { console.error(e.message); pool.end(); });
"
```

**Si solo quieres resetear la contraseña**:

```bash
cd /home/corazon2/ProjectNextJs_parroquia-icm && /home/corazon2/nodevenv/ProjectNextJs_parroquia-icm/20/bin/node -e "
require('./node_modules/@next/env').loadEnvConfig('.');
const { Pool } = require('./node_modules/pg');
const pool = new Pool({ host: process.env.DB_HOST, port: parseInt(process.env.DB_PORT||'5432'), user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
pool.query('UPDATE admin_users SET password_hash = \$1 WHERE email = \$2', ['HASH_GENERADO', 'admin@parroquiaicm.com']).then(r => {
  console.log('Password actualizado:', r.rowCount, 'fila(s)');
  pool.end();
}).catch(e => { console.error(e.message); pool.end(); });
"
```

### Credenciales actuales:

- **Email:** `admin@parroquiaicm.com`
- **Password:** `Admin123!`

> ⚠️ **Se recomienda cambiar la contraseña por una más segura en producción.**

---

## 📋 Resumen Express (para copiar/pegar rápido)

> ⚠️ **Solo usa este resumen si ya conoces bien el proceso.** Si es tu primera vez o tienes dudas, sigue la guía completa de arriba.

### En tu PC (PowerShell) — ejecutar uno por uno:

```powershell
$env:JWT_SECRET='build-time-placeholder'; $env:NODE_ENV='production'; npm run build
```

```powershell
Copy-Item -Recurse -Force "public" ".next\standalone\public"
```

```powershell
Copy-Item -Recurse -Force ".next\static" ".next\standalone\.next\static"
```

```powershell
Compress-Archive -Path ".next\standalone\*" -DestinationPath "update.zip" -Force
```

### En el servidor (después de subir el ZIP) — ejecutar uno por uno:

```bash
cd /home/corazon2/ProjectNextJs_parroquia-icm
```

```bash
ls -la update.zip
```

```bash
rm -rf .next node_modules public server.js package.json package-lock.json src database scripts
```

```bash
unzip update.zip
```

```bash
chmod -R 755 /home/corazon2/ProjectNextJs_parroquia-icm/
```

```bash
ln -s /home/corazon2/public_html/uploads /home/corazon2/ProjectNextJs_parroquia-icm/public/uploads
```

```bash
rm update.zip
```

Luego: **cPanel → Setup Node.js App → RESTART**
