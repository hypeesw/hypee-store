HYPEE_ — PANEL ONLINE (PREPARACIÓN)
==================================

Incluye:
- index.html: tienda pública conectada al catálogo online.
- admin-online.html: panel privado con login, alta de productos, imágenes, publicación/ocultación y eliminación.
- admin-online.js / storefront-online.js: lógica de Supabase.
- supabase-schema.sql: tablas, políticas RLS y bucket de imágenes.
- supabase-config.js: URL y clave pública del proyecto.

PASOS DE CONFIGURACIÓN (requiere crear proyecto Supabase):
1. Crear un proyecto en Supabase.
2. En SQL Editor, ejecutar todo supabase-schema.sql.
3. En Project Settings > API, copiar Project URL y anon/public key. Pegarlas en supabase-config.js. Nunca usar service_role key.
4. En Authentication > Providers, habilitar Email. Crear el usuario administrador.
5. En Authentication > Users, abrir el usuario administrador y editar app_metadata para incluir: {"role":"admin"}. Guardar. No usar user_metadata para el rol.
6. En Authentication > URL Configuration, configurar la URL del sitio publicado como Site URL y agregarla a Redirect URLs.
7. Publicar la carpeta completa en un hosting HTTPS. No abrir módulos ES desde file://; probar mediante hosting local o publicar primero en entorno de prueba.
8. Abrir /admin-online.html e iniciar sesión.

SEGURIDAD:
- La clave anon/public está diseñada para frontend con RLS activo.
- Nunca compartir service_role key, contraseñas ni códigos de recuperación.
- RLS permite leer públicamente solo productos activos. Solo JWT con app_metadata.role=admin puede administrar.
- Crear la cuenta y asignar el rol con cuidado. Activar MFA si está disponible.

IMPORTANTE:
Esta entrega deja preparado el código del panel online, pero NO está conectado ni publicado hasta crear el proyecto Supabase, configurar sus claves y desplegar la web. No se han creado usuarios, productos ni cobros reales. La gestión de pedidos y pagos reales se implementa en una etapa posterior.
