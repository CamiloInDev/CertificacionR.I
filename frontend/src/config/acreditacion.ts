/**
 * Estado de la acreditación ONAC 19-OIN-095 (ISO/IEC 17020:2012, inspección de equipos).
 *
 * true = VIGENTE (suspensión del 28-dic-2026 levantada el 30-dic-2026, aviso de Calidad).
 * false = SUSPENDIDA. Mientras sea false:
 *  - /equipos1 muestra el aviso de suspensión y oculta "Consultar Certificados de Inspección".
 *  - /conozcanos oculta la tarjeta de la acreditación 19-OIN-095.
 *  - El menú "Consulta Certificados" y /consulta-certificados ocultan la consulta de inspección;
 *    /consulta-certificados/inspecciones redirige a /equipos1.
 *  - Inicio dice "Acreditaciones emitidas" en lugar de "Acreditaciones vigentes".
 *
 * Al levantarse la suspensión: poner true, compilar y desplegar (ver MEMORIA.md, "Suspensión ONAC 19-OIN-095").
 */
export const ACREDITACION_INSPECCION_ACTIVA = true
