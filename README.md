# Arepas Las Delicias 🫓

Página web de una sola página para **Arepas Las Delicias**, un emprendimiento gastronómico de arepas
rellenas colombianas.

> **Proyecto académico – Emprendimiento ficticio.** Los precios, el número de WhatsApp y las redes
> sociales son datos de ejemplo. La página no tiene pagos en línea ni guarda datos de los visitantes.

## Contenido

- **Inicio**: imagen principal, eslogan y botón al menú.
- **Quiénes somos**: historia, misión y visión.
- **Productos**: 4 arepas con imagen, precio y botón para pedir por WhatsApp, más el servicio de encargos.
- **Propuesta de valor**: 6 beneficios con ícono.
- **Contacto**: formulario que abre WhatsApp con el mensaje armado, redes sociales y horario.
- Menú fijo con hamburguesa en celular, botón flotante de WhatsApp y footer con créditos.

Hecho con **React + Vite**, CSS puro (un archivo por componente), **react-icons** y las fuentes
**Baloo 2** y **Nunito** de Google Fonts.

## Cómo correrlo en tu computador

Necesitas tener instalado [Node.js](https://nodejs.org/) (versión 20 o superior).

```bash
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # abre el servidor de desarrollo en http://localhost:5173
npm run build    # genera la versión final en la carpeta dist/
npm run preview  # revisa localmente la versión de dist/
```

## Cómo personalizarlo

| Quiero cambiar…                         | Archivo                         |
| --------------------------------------- | ------------------------------- |
| Número de WhatsApp, redes, horario      | `src/data/config.js`            |
| Productos, precios y descripciones      | `src/data/products.js`          |
| Beneficios de la propuesta de valor     | `src/data/benefits.js`          |
| Créditos de las imágenes                | `src/data/imageCredits.js`      |
| Colores y tipografías de todo el sitio  | `src/index.css` (bloque `:root`)|
| Imágenes                                | `src/assets/images/`            |

### Número de WhatsApp

En `src/data/config.js` cambia `whatsapp` por el número en formato internacional, **sin `+` ni
espacios** (por ejemplo, `573001234567` para un celular de Colombia) y `whatsappVisible` por como
quieres que se lea en pantalla. Todos los botones de WhatsApp se actualizan solos.

### Redes sociales

En el mismo archivo cambia `instagram`, `instagramUsuario`, `facebook` y `facebookNombre`.

### Imágenes

Las fotos actuales son de Pexels y Unsplash (licencia libre), con sus créditos en el footer. Para cambiarlas por fotos propias
sigue las instrucciones de
[`src/assets/images/README.md`](src/assets/images/README.md): reemplaza el archivo con el mismo
nombre y actualiza `src/data/imageCredits.js`. El texto de créditos del footer cambia según el valor
de `tipoImagenes` (`'provisionales'`, `'bancos'` o `'propias'`).

## Publicarlo gratis (enlace público, sin iniciar sesión para verlo)

Primero genera la versión final:

```bash
npm run build
```

Esto crea la carpeta **`dist/`**, que es la que se publica.

### Opción 1: Netlify arrastrando la carpeta (la más fácil)

1. Entra a <https://app.netlify.com/drop> (te pedirá crear una cuenta gratuita, por ejemplo con tu correo o GitHub).
2. Arrastra la carpeta **`dist`** a la página.
3. En unos segundos tendrás un enlace como `https://nombre-aleatorio.netlify.app`.
4. Opcional: en **Site configuration → Change site name** puedes cambiarlo a algo como
   `arepas-las-delicias.netlify.app` (si está disponible).

Cada vez que hagas cambios, vuelve a ejecutar `npm run build` y arrastra de nuevo la carpeta `dist`
en la pestaña **Deploys** del sitio.

### Opción 2: Netlify conectado a GitHub (se actualiza solo)

1. Sube el proyecto a un repositorio de GitHub (sin la carpeta `node_modules`; el `.gitignore` ya la excluye).
2. En Netlify: **Add new site → Import an existing project → GitHub** y elige el repositorio.
3. Configuración de compilación:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Pulsa **Deploy**. Cada vez que subas cambios a GitHub, el sitio se actualiza automáticamente.

### Opción 3: Vercel

1. Sube el proyecto a GitHub.
2. Entra a <https://vercel.com>, inicia sesión con GitHub y pulsa **Add New → Project**.
3. Importa el repositorio. Vercel detecta Vite solo (Build command `npm run build`, Output `dist`).
4. Pulsa **Deploy** y obtendrás un enlace como `https://arepas-las-delicias.vercel.app`.

Las tres opciones son gratuitas, no necesitan dominio pago y el enlace se puede abrir sin iniciar
sesión. Antes de entregarlo, abre el enlace en una ventana de incógnito y en tu celular para
comprobarlo.

## Estructura

```
src/
  components/   Navbar, Hero, About, Products, ProductCard, ValueProposition,
                Contact, ContactForm, Footer, WhatsAppButton (cada uno con su .css)
  data/         config.js, products.js, benefits.js, imageCredits.js, navLinks.js
  hooks/        useReveal.js (animación de aparición al hacer scroll)
  assets/images hero.jpg, nosotros.jpg, arepa-*.jpg
  App.jsx
  index.css     paleta de colores, tipografías y estilos compartidos
```

---

© 2026 Arepas Las Delicias – Proyecto académico. Emprendimiento ficticio sin fines comerciales.
