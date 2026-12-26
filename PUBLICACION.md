# Publicación de ASSI SURL

La portada utiliza el paquete ASSI Web 2027 v1.2, el logotipo autorizado y los datos aprobados de `_data/assi.json`. Mantener el PNG completo sobre blanco. La ilustración del globo usa datos de Natural Earth (dominio público).

## Compilación

Usar Jekyll 4.3 desde la raíz del repositorio. Para publicar en la raíz de un dominio, ejecutar en Bash

```bash
jekyll build --baseurl ''
(cd _site && zip -r ../assi-surl.zip index.html admin about servicios assi.vcf assets)
```

Para GitHub Pages bajo /assisurl, compilar con `jekyll build` sin cambiar el valor de baseurl de _config.yml. Para otra ruta usar `jekyll build --baseurl /ruta`. Publicar únicamente el resultado de la compilación. Los ZIP de identidad y el administrador de la plantilla inicial quedan excluidos.

## Verificación

Activar HTTPS, configurar DNS según el proveedor y comprobar desde otra red la portada, los iconos, la navegación móvil y los enlaces de teléfono y correo. Probar ambos temas y confirmar que el destinatario es assi@enet.cu antes de enviar un mensaje de prueba.

El acceso a `/admin/` muestra enlaces públicos. GitHub autentica y controla la edición mediante los permisos de Yeoresley/assisurl. Activar la verificación en dos pasos en GitHub y no compartir la cuenta.

Las consultas se preparan en memoria. El visitante puede copiar el texto o abrir su aplicación de correo para enviarlo. No hay un servidor de formularios ni acceso a expedientes. Mantener datos laborales privados fuera de la web pública.

## Pruebas del portal

Con Chromium instalado en /usr/bin/chromium y Playwright para Python, ejecutar `python _checks/portal.py http://127.0.0.1:4000/assisurl/` con el servidor activo. Para probar la versión de dominio raíz, usar la URL de la raíz del servidor de prueba.

Cada archivo de _servicios contiene una ficha pública. El campo indice identifica la posición de su servicio en _data/assi.json, empezando por cero. Mantener sincronizados los índices al reorganizar el catálogo. La tarjeta de contacto se genera desde esos mismos datos.
