# Imágenes del sitio

Las fotos actuales son de **Pexels** y **Unsplash**, bancos de imágenes gratuitos que permiten
usarlas sin pagar. Se recortaron a proporción 4:3 (16:9 la de inicio) y se optimizaron para la web.
El autor y el enlace de cada una están en `src/data/imageCredits.js` y se muestran en el footer
("Ver créditos").

| Archivo             | Dónde aparece              | Autor                 | Fuente   |
| ------------------- | -------------------------- | --------------------- | -------- |
| `hero.jpg`          | Imagen grande de Inicio    | Allan González        | Pexels   |
| `nosotros.jpg`      | Quiénes somos              | Connor Scott McManus  | Pexels   |
| `arepa-queso.jpg`   | Tarjeta "Arepa de queso"   | Christian Bolaños     | Pexels   |
| `arepa-pollo.jpg`   | Tarjeta "Arepa de pollo"   | Nano Erdozain         | Pexels   |
| `arepa-chorizo.jpg` | Tarjeta "Arepa de chorizo" | Yerumith Cedeño       | Pexels   |
| `arepa-mixta.jpg`   | Tarjeta "Arepa mixta"      | Michael Navarro       | Unsplash |

Licencias: <https://www.pexels.com/license/> y <https://unsplash.com/license>.

## Cambiarlas por fotos propias

1. Toma la foto (de preferencia horizontal y con la arepa en el centro).
2. Renómbrala exactamente como el archivo que vas a reemplazar (por ejemplo, `arepa-queso.jpg`).
3. Cópiala en esta carpeta reemplazando la anterior. La página la recorta sola con `object-fit: cover`.
4. En `src/data/imageCredits.js`, cambia `tipoImagenes` a `'propias'` si **todas** son propias, o
   actualiza el autor y la fuente de la foto que cambiaste.
5. Actualiza el texto alternativo (`alt`) para que describa la foto nueva: está en
   `src/data/products.js`, `src/components/Hero.jsx` o `src/components/About.jsx`.

Tamaño recomendado: 1200 × 900 px y menos de 300 KB, para que la página cargue rápido en celular.
