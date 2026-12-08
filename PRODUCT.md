# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Madres, padres y apoderados de niños de 3 meses a 6 años que viven o trabajan en Vitacura y alrededores (Santiago, Chile). Llegan buscando jardín infantil o sala cuna, casi siempre desde el celular (Instagram, Google, recomendación de otra familia). Su tarea: sentir confianza en quién cuidará a su hijo, confirmar edades/niveles/horarios y agendar una visita.

## Product Purpose
Web del Jardín Infantil Be Happy. Existe para que una familia que no conoce el jardín confíe lo suficiente como para agendar una visita por WhatsApp. Éxito = mensajes de WhatsApp pidiendo visita, sobre todo durante el período de matrícula.

## Positioning
Una familia de educadoras que cuida a cada niño como si fuera propio: trato cercano, jardín familiar donde el equipo conoce a cada niño por su nombre. Lo respaldan las fotos reales de la vida diaria y las celebraciones del jardín.

## Operating Context
- Contacto principal: WhatsApp (+56 9 6509 2786) con mensaje pre-escrito para agendar visita. Secundario: Instagram @jardinbehappy, correo contacto@jardinbehappy.cl.
- Dirección: Las Hualtatas 9082, Vitacura, Santiago.
- Niveles: Sala Cuna (3 meses–2 años), Medio Menor (2–3), Medio Mayor (3–4), Transición (4–6). Horario extendido; jornada completa y media jornada.
- Calendario de celebraciones: Fonda, Semana del Jardín, Día del niño, Día del cine, Día de la mamá/papá, cumpleaños.

## Capabilities and Constraints
- Sitio estático HTML/CSS/JS, sin framework ni build, publicado en Vercel desde GitHub (cada commit publica).
- Todo el texto sale de `content.json`, que edita una persona no técnica desde la interfaz de GitHub. La web debe seguir funcionando con cualquier texto ahí y ocultar secciones vacías (p. ej. testimonios).
- La galería se arma desde `content.json` (`galeria[].fotos`, con `respaldo` SVG cuando falta la foto).
- Horarios por nivel: la familia los tiene y los entregará; mientras, el campo dice "Editar horario".

## Brand Commitments
- Nombre: Jardín Infantil Be Happy; marca escrita "be happy" en minúscula.
- Logo oficial: `logo.svg` (círculo blanco, "JARDÍN INFANTIL" en azul, "be happy" en rosado, ocho franjas verticales: rojo #ef4b4b, naranja #f7a21b, amarillo #fcd23c, verde #3fb24a, turquesa #20b7b0, azul #2f7fd8, morado #8a4fc9, rosado #ee5fa7). Se mantiene tal cual.
- Voz: español de Chile, cálida y directa, tuteo ("Agenda tu visita", "Ven a conocernos").

## Evidence on Hand
- Fotos reales autorizadas por los apoderados en `fotos/` (cumpleaños, fonda, cine, día del niño, papá, mamá). Algunas listadas en `content.json` aún no existen y caen al SVG de respaldo.
- Testimonios reales: la familia los tiene y los entregará; los actuales en `content.json` son de relleno. No inventar testimonios, cifras, años de trayectoria ni certificaciones.

## Product Principles
1. Confianza antes que espectáculo: el visitante es un padre decidiendo a quién deja a su hijo.
2. Las personas y los niños reales son la prueba; nada de imágenes de stock.
3. Una sola acción: agendar visita por WhatsApp, siempre a mano en el celular.
4. Editable por cualquiera: `content.json` manda, y el diseño aguanta textos largos o vacíos.

## Accessibility & Inclusion
Lectura cómoda en celular para todo tipo de apoderados (abuelos incluidos): texto grande, contraste suficiente, botones táctiles amplios, movimiento respetando `prefers-reduced-motion`.
