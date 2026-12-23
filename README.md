# GOD PUN — catálogo web

Página pública: https://godpun.github.io/godpun-web/

## Actualizar el catálogo y stock

Abre `catalogo.js` en la rama `main` y edita únicamente el producto correspondiente en PRODUCTOS. Conserva los códigos de referencia.
- `stock: null`: disponibilidad por confirmar; `stock: 0`: agotado; `stock: 1` o cualquier entero positivo: unidades disponibles.
- `price`: precio en pesos colombianos, sin puntos, o `null` si se cotiza.
- `custom`: "sí", "no" o "consultar". `customPrice`: valor de personalización incluido, cuando se conozca.
- `unique: true`: pieza única. `image`: ruta exacta de la fotografía en el repositorio; usa `null` si falta la foto.
- Añade fotografías reales a las carpetas `images/rinoneras/`, `images/sets/`, `images/cosmetiqueras/` o `images/cuero/` según el producto.

Guarda los cambios en main. GitHub Pages publicará la actualización. El stock es **manual**: cada pedido llega a WhatsApp y no descuenta existencias automáticamente. Actualiza el conteo al confirmar las ventas.

Las existencias actuales están sin confirmar hasta que la dueña indique cantidades. No publicar stock positivo supuesto.
