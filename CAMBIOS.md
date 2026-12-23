# Historial de versiones

## Codes 0.1 (15-oct-2026)
Versión base con todo lo hecho hasta ahora: facturas, recopiladas de Gmail, subida de facturas en PDF con lector, alerta de factura repetida, calendario enlazado con Google, estación de servicio y usuario en combustible/aceite, proveedores ordenados con buscador.

## Codes 0.2 (15-oct-2026)
- Subir facturas (PDF): si la factura ya estaba en recopiladas como pendiente o descartada, se vuelve a leer y queda pendiente de nuevo (antes decía "ya estaba… descartada" y no dejaba subirla).
- Factura repetida: la alerta al cargar compara número de comprobante + monto + fecha de emisión (y el proveedor) y avisa que puede ser la misma factura cargada dos veces; se puede descartar o seguir.
- Facturas: dueño y contador pueden seleccionar, modificar y eliminar facturas ya cargadas.
- Lector de facturas más preciso (ver 0.1 → importes verificados, dólares, etc.).

## Codes 0.3 (15-oct-2026)
- IVA por alícuota: 0 % · 10,5 % · 21 % · 27 % · Otros (se carga a mano). El lector detecta la alícuota de la factura y calcula IVA = neto × alícuota; lo que sobre hasta el total (percepciones, no gravado) va a "otros". Si no puede determinar una única alícuota, deja el IVA de la factura y avisa.
- Editar una recopilada y cargar una factura a mano usan el mismo selector de alícuota (IVA calculado, o editable si se elige "Otros").
- Corregido: en el formulario manual, la alícuota 10,5 % se calculaba como 105 %.

## Codes 0.4 (15-oct-2026)
- Un CUIT no se repite entre clientes/proveedores: al cargar una factura (recopilada, manual o desde una transacción) si el CUIT ya existe se usa ese proveedor automáticamente en vez de crear otro o dar error. Si era solo cliente (o solo proveedor) pasa a "cliente y proveedor".
- En "proveedor nuevo", al escribir un CUIT que ya existe se elige solo el proveedor existente. La base de datos ya impedía CUIT duplicados.

## Codes 0.5 (15-oct-2026)
- Calendario: cada recordatorio creado en la app muestra "Enlazando con Google…" hasta que el script de Google lo copia, y después "En Google".
- Script de Google (Apps Script): el calendario se sincroniza cada 1 minuto (antes 5 o 10). Hay que pegar el script nuevo y ejecutar "instalar" una vez.

## Codes 0.6 (17-oct-2026)
- Combustible y aceite: cada tabla de obra termina con una fila de totales (litros y total en $), y al final hay un total general de todas las obras.
- Avisos de Telegram por cada movimiento de calendario, cheques y combustible (ver cambios del 15-oct en el script de Google).

## Codes 0.7 (17-oct-2026)
- Nueva pantalla **Avance de obra** (Ingeniería / Obras): cada obra se divide en ítems con su incidencia en % (tienen que sumar 100 %; el sistema avisa si no suman y no deja pasarse).
- Cada ítem puede tener un subcontratista asignado (uno por ítem). Su avance sale solo de la última certificación cargada a ese subcontratista (avance acumulado); desde la fila se abre "Cargar avance del subcontrato".
- Los ítems de trabajo propio (sin subcontratista) tienen el avance a mano en la misma fila.
- Avance total de la obra = suma de incidencia × avance de cada ítem. Se puede descargar en Excel.
- Carga y modificación: dueño e ingeniero. Contador y lector solo ven. Obra finalizada: queda fija.
- Base de datos: tabla `obra_items` (con permisos, auditoría, tiempo real y bloqueo de obra finalizada).

## Codes 0.8 (17-oct-2026)
- Obras finalizadas: ya no aparecen como centro de costo en las listas y selectores (inicio, filtros y formularios de transacciones, resumen, Contratistas, Certificación, Resumen de gasto, Avance de obra). Quedan solo en Centro de costos (Administración) y en Centro de costos (obras) de Ingeniería, donde el dueño puede reabrirlas. Los resultados históricos del Resumen operativo siguen incluyéndolas.
- Avance de obra: cada obra en curso se muestra como una tarjeta con su % de avance y, arriba, una solapa que abre el detalle: ítems con su incidencia, subcontratistas y la lista de certificaciones de cada uno con cuánto suma cada una al avance de la obra. Aviso si hay subcontratistas sin ítem asignado.

## Codes 0.9 (17-oct-2026)
- Avance de obra: en el bloque de cada subcontratista (dentro de la solapa de la obra) el dueño y el ingeniero anotan directamente su incidencia en % en la obra. No hace falta crear un ítem aparte: el sistema lo crea solo. Valida que no pase de 100 % entre todos. Con la incidencia cargada, cada certificación del subcontratista suma al avance de la obra.

## Codes 1.0 (17-oct-2026)
- Obras finalizadas: nuevo botón **Eliminar registro** (solo el dueño) en Centros de costo y en Centro de costos (obras). Saca la obra de esas listas pero **no borra ningún movimiento**: ingresos, egresos, facturas, contratistas, certificaciones y combustible quedan, y los movimientos se siguen viendo en Administración y en el Resumen para el cierre de ejercicio.
- Al final de Centros de costo, "Obras eliminadas" permite al dueño volver a mostrarlas.
- Base de datos: tabla `centros_archivados` (solo el dueño agrega o quita; con auditoría y tiempo real).

## Nota 1.0 (DB)
- El dueño puede eliminar movimientos (transacciones, con sus pagos, retenciones y facturas vinculadas) de una obra finalizada que fue "eliminada" de Centros de costo. Cualquier otro cambio sobre una obra finalizada sigue bloqueado. Migración `dueno_borra_asientos_de_obra_archivada` (función `obra_bloquea`).

## 1.1
- Al elegir Transferencia, la cuenta por defecto (Sale de / Entra a) es Banco Patagonia; se puede cambiar.

## 1.2
- Nuevo ítem **Control Sueldos** en Administración (dueño y contadores; lector, ingeniero y operario no lo ven), con tres solapas:
  - **Legajo de empleados**: datos personales, laborales (convenio, categoría, zona, obra), obra social, ART, banco/CBU, talles, baja y reactivación. Valida DNI, CUIL y legajo único.
  - **Emisión de recibos**: liquidación por convenio con la escala vigente en el período (jornal por hora o sueldo mensual, horas extra, asistencia, antigüedad, no remunerativos, adelantos), aportes del trabajador, contribuciones del empleador, fondo de cese (UOCRA) y costo laboral total con gráfico. Recibo imprimible / PDF con las 4 secciones del Decreto 407/2026. Se guarda tal como se emitió.
  - **Convenios**: UOCRA 76/75 y UECARA 660/13 con escalas por vigencia (historial), parámetros y alícuotas editables, "Nueva escala" copiando con % de aumento, "Buscar actualización" (fuentes + marcar revisado) y datos del empleador.
- Base: tablas `sueldos_empresa`, `sueldos_convenios`, `sueldos_escalas`, `sueldos_empleados`, `sueldos_recibos` (solo dueño/contador; eliminar legajos y recibos solo el dueño). Escalas UOCRA sept–nov 2026 y UECARA oct 2026 cargadas.

## 1.3
- Cargas de combustible y aceite: solo el dueño ve el botón Eliminar. Cargar sigue igual. (Falta el bloqueo equivalente en la base de datos: pendiente de confirmación.)

## 1.4
- Combustible y aceite funcionan como el resto de las listas (Transacciones, Cheques, etc.): casillero en cada fila y para seleccionar todas, y barra con **Modificar** y **Eliminar** (solo el dueño). Se puede modificar máquina, obra, tipo, fecha y hora, litros y estación; antes de guardar se ve un resumen y queda en Auditoría. El precio por litro queda el de la carga.

## 1.5
- Convenios: UOCRA y UECARA en solapas separadas, y botones y valores de la escala bien acomodados (el valor ya no se pisa con Eliminar).

## 1.6
- Control Sueldos › Emisión de recibos: **importar la planilla de horas** (Excel .xlsx, PDF de texto o CSV, sin IA). Se leen las columnas por sus títulos (horas, feriados, extras 50 %, incremento solidario, SAC, presentismo, seguro, ATP, neto), se vinculan con los legajos (o se crean los que faltan), se calcula cada recibo con el convenio y se compara con el neto de la planilla. Se tildan los que se aceptan, se emiten y se guardan todos juntos en un PDF. Opción de usar el valor hora de la planilla.
- Recibos: feriados, incremento solidario, SAC, seguro y ATP.

## 1.7
- Cheques y Echeqs: los cheques cuya fecha de pago ya pasó muestran "Venció · confirmar" con botones **Ya se pagó / Ya se cobró** o **Rechazado**. Los pagados o cobrados se ven en amarillo en el listado y en los calendarios (Cheques y Calendario). Solo el dueño puede deshacer.

## 1.8
- Facturas recopiladas: se corrigió que las facturas subidas a mano tomaran el proveedor de la anterior (Track Mar SACI). Ahora, si el CUIT leído es de un proveedor del sistema, se completan solos proveedor y razón social; al editar, si se cambia el CUIT o el proveedor, el otro dato se completa y todo se puede corregir a mano.

## 1.9
- Posición de IVA: botón **Ver** en cada factura del detalle mensual. Abre una ventana con los datos y el PDF original (si la factura entró por Facturas recopiladas o por la subida de PDF). Las cargadas a mano muestran los datos y avisan que no tienen PDF.

## 1.10
- Subir facturas (PDF): ahora acepta también las **emitidas por CODES**. El sistema mira quién emite: si el emisor es CODES (su CUIT) la factura va a Facturas como **emitida** (genera débito fiscal) y la contraparte es el cliente; si emite otro, va como **recibida** (genera crédito fiscal). Se puede corregir a mano en Editar ("Qué es esta factura"). El puente de Gmail sigue ignorando las emitidas.
- Base: columna `lado` en facturas_recopiladas (sql/11) y función leer_factura actualizada.

## Codes 1.11 (26-oct-2026)
- Facturas emitidas por CODES: el lector ahora sigue la estructura real del comprobante ARCA. Emisor = CODES (arriba a la izquierda, se confirma con el CUIT); cliente = bloque del medio (CUIT, razón social, domicilio). Antes tomaba como cliente el texto de las etiquetas ("Domicilio Comercial: 05/10/2026…").
- Facturas B emitidas: usa el "IVA Contenido" que informa ARCA como débito fiscal (antes quedaba IVA 0 o total 0).
- La fecha de emisión se toma del bloque de fechas del comprobante.
- Corregidas las 7 facturas emitidas ya subidas (cliente, fecha, neto/IVA/total, lado débito).

## Codes 1.12 (26-oct-2026)
- Facturas recopiladas: la app no leía la columna "lado" y mostraba las emitidas por CODES como recibidas (crédito fiscal). Ahora las emitidas se ven y se cargan como emitidas (débito fiscal), con el cliente en lugar del proveedor.

## Codes 1.13 (26-oct-2026)
- **Papelera**: todo lo que se borra (facturas, cheques, transacciones, clientes/proveedores, centros de costo, contratistas, sueldos, combustible, etc.) ahora se guarda en la Papelera (menú Administración) en vez de perderse. Cada elemento muestra qué era, quién y cuándo lo borró y cuántos días le quedan. Botón **Restaurar** lo devuelve a donde estaba. A las 3 semanas se elimina solo.
- Base: tabla `papelera` y función `purgar_papelera` (sql/12). Visible para dueño y contador.

## Codes 1.14 (26-oct-2026)
- Resumen → "Por centro de costo": ahora muestra solo los centros activos. Los finalizados o desactivados aparecen abajo en otro cuadro, "Centros finalizados o inactivos".

## Codes 1.15 (26-oct-2026)
- Transacciones → totales del registro: ya no mezclan pesos con dólares. Si en lo que se ve hay operaciones en dólares, los totales (ingresos, egresos, resultado, internos) se muestran en dos bloques: en pesos y en dólares (US$). También en el Excel exportado.

## Codes 1.16 (28-oct-2026)
- **Importar Excel de ARCA** (Facturas y Facturas recopiladas): se sube el Excel "Mis Comprobantes Recibidos" y cada comprobante nuevo queda como **Pendiente** en Facturas recopiladas para aceptarlo (Cargar) o rechazarlo (Descartar). Lee facturas A/B/C/M y notas de crédito/débito; los recibos no se usan; los de dólares se pasan a pesos con el tipo de cambio de ARCA.
- Repetidas: se compara CUIT del emisor + punto de venta + número (mismo tipo o mismo importe) contra Facturas cargadas, Facturas recopiladas (cualquier estado) y dentro del mismo Excel. Si la factura cargada no tiene CUIT, compara punto de venta + número + importe. Al terminar muestra cuántas son nuevas, cuáles ya estaban y por qué.
- Base: permiso para insertar en facturas_recopiladas (sql/13).

## Codes 1.17 (28-oct-2026)
- Facturas: nuevo dato **"Cómo está la factura"** con tres opciones: Física (papel), Digital (PDF / mail) o Solo en ARCA. Se elige al cargar una factura, al editarla (también en lote) y en Facturas recopiladas. Se ve como una etiqueta bajo el número de comprobante.
- Valores iniciales: lo que llega por mail o se sube en PDF queda como Digital; lo que viene del Excel de ARCA queda como Solo en ARCA; las facturas cargadas a mano quedan sin definir hasta que el contador lo complete. Al pasar de Recopiladas a Facturas el dato se conserva.

## Codes 1.18 (29-oct-2026)
- Nuevo ítem **Oficina** en Administración, debajo de Usuarios. Muestra en 3D un equipo de 9 agentes (Director Ejecutivo; Director Adm. con Compras, Pagos y Cobros; Director Marketing con Imagen, Guion y Redes) con su organigrama.
- Los cuatro puestos de Administración controlan los datos del sistema en vivo (solo lectura, sin consultas nuevas a la base): facturas de venta sin cobro, facturas borradas, cobrado contra facturado, pagos sin factura, proveedores concentrados, combustible (premium contra diésel 500, falta de km/horas), cheques vencidos y por vencer, saldos negativos, movimientos repetidos, fechas imposibles, obras de prueba y clientes duplicados.
- Se recalcula solo cada vez que cambia algo; cuando entra un movimiento nuevo, un informe viaja del agente a su jefe. Los informes que suben por la jerarquía son las alertas abiertas.
- Archivos: `oficina.js` (carga solo al abrir la pantalla; usa three.js desde cdnjs/jsDelivr). Si el navegador no puede abrir 3D, queda el organigrama.
- Marketing todavía no tiene datos (falta el usuario de Instagram).

## Codes 1.19 (29-oct-2026)
- Oficina: caja de charla con el Director Ejecutivo, debajo de la oficina. Solo para el dueño. Él responde con los hallazgos de los contadores de ese momento; solo recomienda, no carga ni paga nada. La charla se guarda en este navegador (botón «Borrar charla»).
- Nueva función de Supabase `director` (archivo `puente/director.ts`). Necesita el secreto `ANTHROPIC_API_KEY` en Supabase → Edge Functions → Secrets; sin él la caja avisa que falta la clave.

## Codes 1.19.1 (29-oct-2026)
- Oficina: la caja del Director Ejecutivo pasa justo debajo de la barra de agentes (antes estaba al final de la pantalla).

## Codes 1.20 (29-oct-2026)
- Oficina: Marketing ya trabaja con datos reales. Imagen, Guion y Redes muestran lo que se leyó del Instagram de CODES (@codesconstrucciones: 18 publicaciones, 94 seguidores) y lo que falta resolver. Se ven en movimiento y le informan al Director Ejecutivo, que ahora también lo conoce en la charla.
- Es una lectura hecha el 29-oct: no se actualiza sola.

## Codes 1.20.1 (29-oct-2026)
- Oficina: Marketing actualizado. Instagram limpio (publicaciones archivadas, logo nuevo), línea editorial «Cómo se hace» (70 % edificio, 20 % maquinaria, 10 % herramientas), plan de 4 semanas y comparación con 5 cuentas del rubro. El Director lo conoce en la charla.

## Codes 1.21 (29-oct-2026)
- Oficina: nuevo contador «Maquinaria», que responde a Dir. Adm. Junta las cargas de combustible de cada semana, las pasa a horas de motor según la ficha del fabricante (o un rango típico por tipo de máquina) y marca las cargas que no cierran: carga mayor que el tanque, o litros que no entran en las horas posibles entre dos cargas.
- Es una estimación (supone que cada carga llena el tanque) y un desvío es para revisar, no prueba nada. Para confirmarlo hacen falta marca y modelo de cada máquina y el horómetro en cada carga.
- Los hallazgos de combustible de Compras (kilometraje y ritmo diario) pasan a Maquinaria; Compras conserva la comparación de precios.

## Codes 1.22 (29-oct-2026)
- Oficina: nuevo contador «Impuestos», que responde a Dir. Adm. Suma las ventas del ejercicio (netas y brutas, con notas de crédito restadas), resta los gastos con factura y estima el resultado a hoy, el proyectado al 31/12 y el impuesto a las Ganancias con la escala de sociedades 2026. También informa IVA e impuesto a los créditos y débitos.
- Informe automático todos los viernes a las 13 h (hora de Argentina). El Director Adm. lo revisa con chequeos (facturas que no suman, fechas imposibles, datos de pocos meses, gastos sin factura). Si no hay problemas graves lo aprueba y el Director Ejecutivo deja un aviso en pantalla al dueño y a los contadores; si lo observa, el aviso va solo al dueño.
- Los avisos aparecen arriba de cualquier pantalla con «Ver en Oficina» y «Entendido». Nuevas tablas en la base: informes_impuestos, anuncios e impuestos_config (escala de Ganancias editable).
- Es una estimación: no incluye amortizaciones, sueldos y cargas, anticipos ni ajuste por inflación, y los pagos sin factura no se descuentan. La cifra final la valida el contador matriculado.
- El Director Ejecutivo conoce al contador Impuestos y puede responder sobre su informe.

## Codes 1.22.1 (29-oct-2026)
- Oficina: los contadores también pueden hablar con el Director Ejecutivo (antes solo el dueño). El Director sabe con quién habla y no lo trata como al dueño. Ven los mismos datos que ya ven en el sistema.

## Codes 1.22.2 (29-oct-2026)
- Oficina: identidad CODES. Logo grande con el rojo de marca detrás del Director Ejecutivo, franja roja y blanca de obra en el zócalo, borde rojo en la alfombra de Dirección y cinco láminas de maquinaria (excavadora, motoniveladora, cargadora frontal, rodillo compactador y camión hormigonero) sobre las paredes. Se mantiene el estilo blanco y gris.
- Impuestos: cuando los pagos sin factura superan el 25 % de las ventas pasa a «urgente» y su recuadro se ve en rojo (cuenta en las alertas del Ejecutivo).

## Codes 1.22.3 (29-oct-2026)
- Oficina: se saca el cuadro rojo «cosas urgentes» de arriba a la izquierda del 3D (el contador de urgentes sigue arriba) y el cartel del fondo ahora lleva el logo real de CODES Construcciones en vez de la «C».

## Codes 1.23 (30-oct-2026)
- Recibos de sueldo: nueva opción **Jornada** (completa o media jornada). En media jornada se liquida el 50 % del sueldo básico y de la antigüedad; el recibo lo indica. Para jornales por hora (UOCRA) no aplica: se cargan las horas trabajadas.
- UECARA: se cargó la escala de la **Zona I – Norte** (incluye Santiago del Estero) de octubre 2026 y queda como zona por defecto al elegir el convenio, al crear un legajo o al importar planillas. El legajo 010 pasó de Zona II – Centro a Zona I – Norte.

## Codes 1.24 (30-oct-2026)
- Recibos de sueldo: la impresión (y el PDF) sale en **una sola hoja A4 por recibo**. Se achicó la letra y los espacios, aportes y contribuciones van lado a lado, y se sacó el encabezado y pie del navegador (fecha y dirección web). Al imprimir varios recibos juntos, cada uno ocupa su propia hoja.

## Codes 1.25 (30-oct-2026)
- Oficina: el Director de Marketing pasa a llamarse **Michael** (Director de Marketing, productor y orquestador). Su ficha ahora cuenta qué hace, sus habilidades y lo que necesita de vos: escribe textos para Instagram con el recetario de marca de CODES, solo habla con Facundo y no tiene acceso a las cuentas.

## Codes 1.26 (30-oct-2026)
- Oficina: Michael ya tiene confirmado el Instagram de CODES (@codesconstrucciones); se saca ese pendiente de su ficha.

## Codes 1.27 (30-oct-2026)
- Transacciones: nuevo dato **«¿Tiene factura?»** con dos opciones: Con factura o Sin factura (en negro). Es obligatorio al cargar un ingreso o un egreso nuevo. Los traspasos internos no lo llevan.
- Las transacciones que ya existían quedan en «Sin definir» hasta que se marquen: se puede hacer desde Modificar (también de a varias a la vez, con la columna nueva). Solo el dueño puede modificar transacciones.
- En la lista de Transacciones hay un filtro nuevo «Factura» (Todas, Con factura, Sin factura, Sin definir) y cada fila y cada detalle muestran la marca.
- Oficina: Compras ya no reclama factura de lo que se marcó sin factura a propósito; muestra aparte cuánto se pagó en negro y avisa cuántos pagos y cobros todavía no se definieron. Cobros e Impuestos muestran lo mismo de su lado.

## Codes 1.28 (30-oct-2026)
- Transacciones: en el detalle de una transacción ya cargada hay un botón nuevo **«Asociar a una factura o crear una»** (o **«Cambiar facturas asociadas»** si ya tenía). Permite tildar facturas existentes del mismo cliente o proveedor, con el importe que corresponde a este pago, o **crear una factura nueva** ahí mismo para ese pago. Solo el dueño puede hacerlo, como el resto de las modificaciones de transacciones.
- Al asociar una factura, la transacción pasa sola a «Con factura». Queda anotado en Auditoría qué facturas tenía antes y cuáles tiene ahora.
- Se controla que las facturas no sumen más que el total de la transacción y que cada una tenga saldo suficiente.
- Arreglo: el filtro «Factura» de Transacciones usaba el mismo nombre interno que el de la pantalla Facturas y podía dejar la lista vacía. Ya están separados.

## Codes 1.29 (30-oct-2026)
- Transacciones: en la columna Factura, lo que va sin factura ahora dice «Sin fact.» con la misma letra que el número de una factura cargada (antes era una etiqueta de color).

## Codes 1.30 (30-oct-2026)
- Nuevo anuncio automático **«Ver posiciones de IVA»**: les aparece al dueño y a los contadores desde el día 20 de cada mes, con un botón «Ir a IVA» que los lleva a la Posición de IVA. Sigue apareciendo hasta que aprieten «Entendido», así no se pierde si ese día no entraron.
- Todos los anuncios (los de la Oficina, los del calendario y este) desaparecen cuando cada usuario aprieta «Entendido». Es por usuario: lo que borra uno no se lo borra a los demás. Los anuncios de la Oficina ahora se borran de verdad; antes solo se marcaban como leídos.
- Los anuncios del calendario ahora también aparecen arriba con su botón «Entendido».

## Codes 1.31 (30-oct-2026)
- Facturas: cada mes tiene ahora una **orejita** (flecha) para abrirlo o cerrarlo, así la lista no queda larguísima. Al entrar se ve abierto el mes más reciente y los demás cerrados; al lado de los filtros hay botones **«Abrir todos los meses»** y **«Cerrar todos»**. Cada mes cerrado sigue mostrando la cantidad de facturas, el débito y el crédito fiscal y el IVA del mes.

## Codes 1.32 (30-oct-2026)
- El **contador** ahora puede asociar o crear una factura en una transacción que ya está hecha (botón «Asociar a una factura o crear una» en el detalle). Sirve para cuando primero se paga y la factura llega días después.
- Solo puede hacer eso: no puede cambiar importes, fechas, medios de pago ni nada más de la transacción; eso sigue siendo del dueño. Al asociar la factura, la transacción queda marcada «con factura».
- Base de datos: nueva función `asociar_facturas` (valida proveedor, saldo de la factura y que no supere el total).

## Codes 1.33 (30-oct-2026)
- Corregido el error «column reference "x" is ambiguous» al marcar una transacción como «Sin factura» (o cambiarle el estado de factura). Venía de la función nueva de 1.32; ahora solo se usa cuando se asocian facturas, y marcar con/sin factura vuelve a guardarse como antes.

## Codes 1.34 (30-oct-2026)
- Recibo de sueldo: se sacó la leyenda del final («Modelo de recibo según el Decreto…», escala aplicada y aviso al contador). Los empleados ya no la ven.
- Emisión de recibos desde la planilla de horas (quincena o mes): al subir la planilla, los empleados que no tienen legajo se **crean solos** (con el convenio elegido arriba; después se completan DNI, CUIL y demás datos). Al apretar «Aceptar y emitir» se emiten todos los recibos y se **abre sola la impresión de todos juntos** en un único PDF, uno por hoja. El botón «Imprimir / guardar PDF de todos» sigue para volver a imprimirlos.

## Codes 1.35 (30-oct-2026)
- Una factura **cancelada** (le falta menos de $1) ya no se ofrece ni se puede asociar a otro pago. Antes, por centavos de redondeo, la factura B 0001-00000103 quedaba con $0,01 de saldo y el sistema se la pegaba a otro cobro (Certificado N.3 del 22/10). Ese vínculo de 1 centavo se sacó; esa transacción queda «Con fact., sin cargar» hasta que le asocien su factura real.
- Al asociar facturas a una transacción ya hecha (dueño y contadores), aparece el botón **«Ver también facturas de otros clientes/proveedores»** para elegir cualquier factura cargada con saldo; se puede seguir creando una factura nueva. La base de datos controla que sea del mismo tipo (venta/compra), que tenga saldo y que no pase el total.

## Codes 1.36 (30-oct-2026)
- Facturas: ahora se puede **cambiar el cliente o proveedor** de una factura aunque ya tenga pagos asociados (antes quedaba bloqueado). Sirve para corregir facturas cargadas con el cliente equivocado.

## Codes 1.37 (30-oct-2026)
- **Recibos emitidos:** casilleros para seleccionar recibos (y uno para marcar todos) y botón **«PDF de los N seleccionados»**, que arma un único PDF con todos juntos, ordenados por apellido, uno por hoja. También **«PDF de todos los emitidos»**.
- **Controlar antes de emitir:** en la importación de la planilla, nuevo botón **«Revisar los N en un PDF (borrador, sin emitir)»** con todos los recibos aceptados juntos, antes de apretar «Aceptar y emitir».
- **Corregir errores:** cada recibo emitido tiene **«Corregir»** (lo anula y abre el formulario con sus mismos datos para ajustarlo y emitirlo de nuevo) y **«Legajo»** (abre el legajo del empleado, por si el error está en sus datos: categoría, CUIL, etc.). Los recibos nuevos guardan los datos con los que se cargaron para poder corregirlos; los viejos se abren con empleado, período y fecha.

## Codes 1.38 (30-oct-2026)
- Recibo de sueldo: arriba a la derecha, en lugar del texto «CODES SRL», va el **logo completo de la empresa**; debajo siguen el CUIT y el domicilio cargados en Convenios. Sigue entrando en una sola hoja A4.

## Codes 1.39 (30-oct-2026)
- **Oficina → solapa «Obras y máquinas»:** cada obra activa es un terreno en isométrico y hay un terreno de **depósito / taller** para las máquinas paradas. Cada máquina tiene su dibujo (excavadora, pala cargadora, motoniveladora, camión, camioneta, tractor, rodillo/vibrador) y **trabaja** (se mueve) mientras está en una obra.
- **Se arrastra una máquina de un terreno a otro** para cambiarla de obra (también desde la ficha, con «Mover a»). La ubicación queda guardada y registrada en Auditoría. Lo pueden mover el dueño y el ingeniero; el contador la ve.
- **Al pasar el mouse por una máquina** (o tocarla en el celular) se abre su ficha: marca, modelo, año y patente; en qué obra está; litros y gasto de los últimos 30 días y totales; cantidad de cargas; precio medio por litro; litros cargados en esa obra; última carga y litros por tipo de combustible. Al pasar por el nombre de una obra se ve el combustible de esa obra.
- Base de datos: nueva columna `obra_actual_id` en centros de costo (`sql/18_maquina_obra_actual.sql`, ya aplicada).

## Codes 1.40 (30-oct-2026)
- **Obras y máquinas rediseñado como la oficina:** cada obra es un terreno con **piso de color por área** (azul, amarillo, verde, naranja, lila, como los pisos de la Oficina), con baldosas y su cartel de código y nombre.
- **Playa de máquinas abajo:** todas las máquinas sin obra aparecen abajo como dibujo con su código. Se **arrastran al terreno de su obra**, y se pueden volver a arrastrar a la playa para dejarlas sin obra. Ya no hay un terreno de depósito.
- **Ficha abajo:** al tocar una máquina, abajo se abre su ficha completa (dibujo, datos, obra actual, combustible últimos 30 días y totales, última carga, litros por tipo) y el selector «Mover a». Al pasar el mouse sigue saliendo un resumen corto.
- El **vibrador/compactador Dynamac** ahora se dibuja como compactador de suelo vial, con el rodillo al frente, y los camiones (incluido «Camiones Alquiler») se dibujan como camión.

## Codes 1.41 (30-oct-2026)
- **Las máquinas trabajan en cada obra:** las excavadoras/retros cavan pozos y cargan los camiones; los camiones van hasta el rincón de descarga, levantan la caja y vuelven; las palas cargadoras llevan tierra de un montón a otro; las motoniveladoras nivelan el suelo y dejan la huella clara; los compactadores pasan el rodillo y dejan la huella oscura; los tractores recorren el terreno y las camionetas van y vienen. Es ilustrativo, pero con movimiento realista (ruedas que giran, brazos y cajas que se mueven). Si el equipo tiene activado «reducir movimiento», se ve quieto.
- **Quitar una obra del gráfico:** con la × del cartel de cada terreno (dueño e ingeniero). Sus máquinas pasan a la playa. Arriba aparecen las obras quitadas para volver a ponerlas con un toque (↺).
- **Aspecto de cada máquina:** al tocarla, en la ficha se elige la **forma** (excavadora, pala, motoniveladora, camión, camioneta, tractor, compactador) y el **color** (paleta o color libre). Por defecto toma la **pintura de su marca** (Caterpillar amarillo, John Deere verde y amarillo, Komatsu, XCMG, Lonking, Liugong, Dynapac, Deutz-Fahr, Zanello, Chery, Mercedes-Benz, Toyota, Ford). Son colores aproximados, sin logos.
- Base de datos: `sql/19_obras_maquinas_aspecto.sql` (columnas `oculta_mapa`, `color_maquina`, `forma_maquina` en centros de costo; ya aplicada).

## Codes 1.42 (30-oct-2026)
- **Obras y máquinas en 3D** (como la Oficina y el video): cada obra es un terreno con piso de color, árboles y su cartel flotante; las máquinas son modelos 3D con su pintura de marca, y trabajan igual que antes (retros que cavan y cargan, camiones que descargan, palas, motoniveladoras, compactadores). Se gira con el mouse arrastrando el fondo, con los botones +, − y ⌂ (vista general) se acerca, aleja y vuelve. Se sigue arrastrando cada máquina de una obra a otra, y los códigos flotan arriba de cada una. Si el navegador no soporta 3D, se ve el dibujo plano de antes.
- **Solapa limpia:** en «Obras y máquinas» ya no aparecen el chat con el Director, la barra de agentes ni el panel de anuncios (eso queda solo en la Oficina 3D y el Organigrama).
- **Editar:** al tocar una máquina, en su ficha hay un botón «Editar datos de la máquina» que abre el formulario (marca, modelo, año, patente, notas) y al guardar o cancelar vuelve a la Oficina.
- **Agregar obra:** botón «+ Agregar obra» arriba, abre el formulario de nueva obra (dueño e ingeniero) y vuelve a la Oficina al terminar.

## Codes 1.43 (30-oct-2026)
- **Obras y máquinas 3D:** se saca la playa de máquinas del escenario; ahora las máquinas sin obra están en una tabla chica abajo a la izquierda («Sin obra», con su código y color). Se arrastran desde ahí a la obra, y se puede arrastrar una máquina de una obra a la tabla para dejarla sin obra. Al tocar un código de la tabla se abre su ficha. Las obras en ejecución ocupan todo el espacio.

## Codes 1.44 (30-oct-2026)
- **Obras y máquinas:** el fondo del escenario pasa a ser el mismo gris de la Oficina 3D (y sigue el modo claro/oscuro), en vez del fondo claro anterior.

## Codes 1.45 (30-oct-2026)
- **Obras y máquinas 3D:** el recuadro es más alto y la cámara arranca más cerca, así las obras y las máquinas se ven bastante más grandes y ocupan casi todo el espacio.

## Codes 1.46 (30-oct-2026)
- **Agregar obra solo con el nombre:** el botón «+ Agregar obra» de Obras y máquinas ya no abre el formulario completo ni la tabla de obras; muestra un campo para el nombre y listo. El código se genera solo (siguiente OBxx). Cliente y valor de contrato se completan después en Centro de costos (obras). Lo hace el dueño o el ingeniero.
- Base de datos: `sql/20_obra_alta_rapida.sql` (ya aplicada). El dueño puede crear una obra sin cliente ni contrato; al contador y a otros roles se les sigue exigiendo, y al dueño también si una obra ya completa pasara a quedar incompleta.
- **Terrenos más grandes y con paisaje:** cada terreno es bastante más grande (las máquinas conservan su tamaño), con un río por el fondo (con ondas que se mueven), árboles en los bordes y esquinas, y un borde de arena en el río.

## Codes 1.47 (30-oct-2026)
- **Obras y máquinas: la vista 3D no se abría** si se tocaba la solapa antes de que terminara de cargar la librería 3D, y quedaba el dibujo plano sin poder girar el mapa. Ahora espera a que cargue y recién ahí abre el 3D (con el río, los árboles y el giro con el mouse).
- Si el 3D no puede abrirse por otro motivo, arriba aparece el motivo en una línea naranja.
- **Nombre de la obra menos invasivo:** el cartel es más chico y translúcido, y va sobre el borde del fondo de cada terreno (no adelante). También en el dibujo plano, que ahora tiene su río.
- Una falla al armar un terreno ya no tira abajo toda la vista 3D.

## Codes 1.48 (30-oct-2026)
- **Obras y máquinas 3D:** el cartel con el nombre de cada obra sube a la zona gris, arriba del terreno, unido a su obra con una línea y un punto del color del área, para que se entienda a qué obra pertenece.
- **El terreno crece según las máquinas:** cuantas más máquinas tiene una obra, más grande es su terreno (de 6 a 11 o más casillas por lado), y la cámara se reacomoda.

## Codes 1.49 (30-oct-2026)
- **Obras y máquinas 3D, más limpio:** el código de cada máquina aparece solo cuando pasás el mouse por arriba de ella (o mientras la arrastrás). El cartel con el nombre de la obra aparece solo cuando hacés clic en ese terreno (con su línea al terreno); otro clic en el mismo terreno o en el fondo lo oculta. Al arrancar no hay ningún cartel.

## Codes 1.50 (30-oct-2026)
- **Máquinas que no se pisan en el mapa 3D:** cada máquina tiene su propio carril y horario. Los camiones esperan en fila, la retro los carga de a uno, salen cargados, dan la vuelta por el terreno hasta donde se descarga la tierra (donde está la pala), vuelcan y vuelven vacíos por otro carril. Palas, motoniveladoras y rodillos trabajan cada uno en su propia franja, y tractores y camionetas recorren el borde de la obra sin cruzarse con nada.
- El terreno se agranda lo justo para que entren todos los carriles. Si una retro tiene más de 3 camiones asignados, los de más quedan estacionados en fila para que no se amontonen.
- Probado con una simulación de 400 combinaciones de máquinas (sin ningún choque); no pude verlo en un navegador real con la librería 3D.

## Codes 1.51 (30-oct-2026)
- **Maquinaria → Accesorios:** nuevo grupo con botón "+ Nuevo accesorio". Tipos: desmalezadora, rastra, tanque regador, casilla y tanque de combustible. Los tres primeros se enganchan a un tractor o camioneta (se elige en "Enganchado a"); las casillas y los tanques de combustible no se enganchan.
- **Mapa 3D:** los accesorios enganchados van atrás del tractor o camioneta y se mueven con él (si movés el tractor a otra obra, el accesorio va con él). Las casillas y tanques de combustible asignados a una obra aparecen juntos en un pequeño campamento con piso de ripio, vallado y bandera, en el terreno de esa obra.
- **Tierra de punta a punta:** la pala ahora retira la tierra que descargan los camiones, la lleva a su carril y la deja en un montón; la motoniveladora la estría y después pasa el rodillo compactador por encima.
- Los dibujos y chips de los accesorios también aparecen en la playa y en las fichas. Base: columna `acoplado_a` (sql/21_accesorios.sql, ya aplicada).
- Probado con simulación de ~410 combinaciones (con accesorios y campamento) sin choques; no se vio en un navegador real con la librería 3D.

## Codes 1.52 (30-oct-2026)
- **Arrastrar un accesorio al mapa 3D:** al soltar una desmalezadora, rastra o tanque regador sobre una obra, aparece un cartel "¿A qué querés conectar…?" con los tractores y camionetas de esa obra (los que ya llevan un accesorio salen en gris), o la opción de dejarlo suelto. Si lo conectás, aparece enganchado atrás de ese tractor o camioneta.
- Las casillas y los tanques de combustible no preguntan nada: al soltarlos en una obra quedan armados como campamento.
- Si arrastrás un accesorio enganchado a otra obra, se desengancha del tractor y se vuelve a preguntar.

## Codes 1.53 (30-oct-2026)
- **Arreglado: accesorios enganchados quedaban quietos.** Cuando el accesorio (o la excavadora o pala principal) era el primero de la lista de la obra, el mapa 3D no lo ponía a trabajar. Ahora los accesorios enganchados se mueven atrás de su tractor o camioneta, y las excavadoras y palas del primer lugar también trabajan.
- **Enganchar desde la ficha:** al tocar un accesorio (desmalezadora, rastra o regador) aparece "Enganchado a", con los tractores y camionetas de su obra.
- **Cartel de la obra:** al hacer clic en un terreno, abajo aparece el cartel con todas las máquinas y accesorios de esa obra (con tipo y a qué están enganchados, o "campamento"). Tocando una máquina de la lista se abre su ficha.
- La rastra se dibuja con discos bien visibles (antes parecían palitos).

## Codes 1.54 (30-oct-2026)
- Los accesorios enganchados (desmalezadora, rastra, regador) ahora van pegados al tractor o camioneta: la barra de tiro llega casi hasta el enganche.

## Codes 1.55 (31-oct-2026)
- **Tanque regador:** tira gotas de agua por atrás mientras anda y deja el piso mojado (huella oscura azulada que se va secando de a poco).
- **Rastra y desmalezadora:** dejan un rastro detrás (tierra removida y pasto cortado) que se va borrando.
- **Arreglado:** la rastra ahora cambia de color cuando elegís un color (el bastidor toma el color; los discos quedan grises).

## Codes 1.56 (31-oct-2026)
- **Tanque regador:** ahora el tanque va a lo largo (alargado, en el sentido de la marcha) y tira más gotas de agua por atrás, en abanico, mientras pasa.

## Codes 1.57 (2-nov-2026)
- **Tique Factura A (y B, C, M):** el Excel de ARCA ya no los descarta como "no es una factura": un Tique Factura A (código 81) se carga como Factura A, el B (82) como Factura B, etc., con sus notas de crédito/débito, y también las facturas de crédito electrónica (FCE). En la observación queda anotado que venían como tique. El lector de PDF (carpeta `puente/`) también tiene esos códigos.
- **Excel de "Mis Comprobantes Emitidos":** el botón "Importar Excel de ARCA" ahora acepta los dos Excel y los distingue solo por las columnas (Emisor = recibidos, Receptor = emitidos). Todo lo que emitió CODES entra como **factura emitida** (débito fiscal, con el IVA discriminado aunque sea B o C) y queda pendiente en Facturas recopiladas para autorizar; el cliente es el receptor. Si en el de recibidos aparece una factura con CUIT emisor de CODES, también la toma como emitida. Se detectan repetidas contra las ya cargadas y las ya recopiladas, separando emitidas y recibidas.

## Codes 1.58 (2-nov-2026)
- **Descartar borra:** cuando un contador o el dueño descarta una factura recopilada (una sola, varias seleccionadas o una repetida), se borra del sistema en vez de quedar como "Descartada". Si el mismo comprobante vuelve a llegar o se vuelve a subir el Excel de ARCA, entra como nueva, como siempre. Quedan en "Descartadas" solo las que el sistema descarta solo por estar ya cargadas en Facturas.
- Se limpiaron las 111 facturas del Excel de ARCA que ya estaban descartadas a mano. Al importar un Excel, las descartadas viejas ya no cuentan como "repetidas".

## Codes 1.59 (2-nov-2026)
- **Director Ejecutivo:** ahora sabe que el sistema se empieza a evaluar el 1/10/2026. Compras, Pagos, Cobros, Impuestos y Dir. Adm. solo consideran datos desde esa fecha; Combustible y Maquinaria se evalúan también con datos anteriores. Recibe la fecha de hoy en el contexto y no la corrige. Si le piden un Excel aclara que no genera archivos.

## Codes 1.60 (2-nov-2026)
- **Oficina: correcciones solo desde el 1/10/2026.** Los avisos de los contadores (faltan comprobantes, ventas sin cobro, cobros sin marcar, etc.) ahora miran solo lo cargado desde esa fecha, porque no se va a cargar el año anterior. Combustible y Maquinaria no se filtran. Los saldos de cuentas y la caja por obra siguen usando todo el historial.
- **Director Ejecutivo:** conoce toda la historia de CODES, pero solo pide correcciones y comprobantes desde el 1/10/2026.

## Codes 1.61 (5-nov-2026)
- **Oficina 3D, arrastre más fluido:** al arrastrar una máquina dentro del terreno, la animación de la obra ya no la mueve de vuelta mientras la llevás (saltaba y se trababa). Si los datos se refrescan en medio del arrastre, la escena ya no se reconstruye: espera a que sueltes. Se evita seleccionar texto o arrastrar la imagen del navegador, y la ficha que acompaña al mouse desde la playa «Sin obra» ahora lleva el color de la máquina y se mueve más suave.

## Codes 1.62 (5-nov-2026)
- **Oficina sin Marketing:** se borró toda el área (Michael, Imagen, Guion y Redes): agentes, tarjetas, organigrama, hallazgos, pendientes y el cartel. Quedan 7 agentes (Director Ejecutivo, Director Adm. y 5 contadores).
- **Oficina 3D reacomodada:** el salón es más angosto y el Director Ejecutivo queda centrado sobre Administración. Se sacó el rincón de estudio y la mesa de planos; las láminas de excavadora y motoniveladora pasaron a la pared derecha. La cámara arranca centrada en la nueva oficina.
- **Director Ejecutivo (chat):** ya no menciona Marketing (función `director` actualizada).

## Codes 1.63 (5-nov-2026)
- **Facturas / IVA, notas de crédito:** en la lista de Facturas las notas de crédito ahora se ven en negativo (neto, IVA y total), igual que como restan en la Posición de IVA. El cálculo toma siempre el valor absoluto del IVA y aplica el signo según el tipo (NC resta, ND suma), así que un comprobante cargado con importes negativos ya no se da vuelta.

## Codes 1.64 (5-nov-2026)
- **Oficina 3D más amplia y con más onda:** el salón vuelve a tener 30 m de ancho, con el equipo de Administración y el Director Ejecutivo en el centro.
  - **Lounge** a la izquierda: dos sofás, mesa ratona, sillones y lámpara de pie.
  - **Bar de café** al fondo, con barra, cafetera y banquetas, y una pantalla grande de «Obras en curso» en la pared.
  - **Sala de reuniones de vidrio** a la derecha, con mesa ovalada, seis sillas y TV.
  - **Maqueta de obra** con edificios, calle y una grúa.
  - Luces cálidas por zona y tiras de luz en rojo CODES.

## Codes 1.65 (5-nov-2026)
- **Oficina 3D, nombres en los escritorios:** las tarjetas flotantes ya no tapan la vista. Cada agente tiene una placa en el frente de su escritorio con su nombre, su estado (Urgente, Entregó, etc.), el porcentaje y la barra. La placa tiene el color del estado y se marca con borde blanco al seleccionar. Se puede hacer clic en ella igual que en el agente.
- **Los cinco contadores quedan en una sola fila,** uno al lado del otro y sin escritorios detrás de otros: Compras, Pagos, Cobros, Maquinaria e Impuestos. Se ajustaron aros, vidrios y líneas del organigrama a la nueva disposición.

## Codes 1.66 (5-nov-2026)
- **Facturas recopiladas, emitidas:** dos facturas distintas del mismo cliente con el mismo punto de venta y número, por ejemplo una factura B y su nota de crédito B, se tomaban como la misma: una quedaba oculta («llegó también en otro mail») y al cargar una se marcaba la otra. Ahora la clave incluye el tipo y si es emitida o recibida.
- **Facturas recopiladas:** la pantalla cargaba solo las últimas 500; ahora carga hasta 3000, para que no queden afuera las pendientes cuando hay muchas cargadas.

## Codes 1.67 (5-nov-2026)
- **Notas de débito emitidas:** ahora se cargan siempre, desde Facturas y desde Facturas recopiladas. No piden elegir mes de IVA (cuenta en el mes de su fecha), no se frenan por «factura repetida» y en recopiladas no se marcan como «ya estaba cargada» sin cargarlas. La nota queda con su propio saldo a cobrar.
- **Facturas recopiladas, emitidas:** ya no exige «que sea a nombre de CODES SRL» (eso solo vale para las recibidas).

## Codes 1.68 (5-nov-2026)
- **Notas de crédito y débito con su factura:** al cargar una nota aparece el campo «Factura que corrige» (obligatorio en las notas de crédito) o «Factura a la que afecta» (opcional en las de débito), con las facturas del mismo cliente o proveedor. Si la factura es anterior al sistema se elige «No está cargada en el sistema». Tabla nueva en la base: `facturas.factura_afectada_id` (sql/24).
- **El saldo de la factura baja con sus notas de crédito:** «A cobrar» y «A pagar» ya descuentan lo corregido por notas.
- **Facturas recopiladas:** al cargar una nota de crédito se vincula sola si coincide en total con una única factura del mismo cliente o proveedor; si no, se carga igual y avisa cuántas quedaron sin vincular.
- **Facturas:** cada nota muestra «Corrige 0001-00000090» o «Sin factura vinculada». El botón **Vincular notas** liga las notas ya cargadas cuando el total coincide con una sola factura. También se cambia con Modificar.
- **Oficina:** Dir. Adm. avisa de las notas de crédito sin factura vinculada, solo desde el 1/10/2026.

## Codes 1.69 (5-nov-2026)
- **Notas de crédito y débito, criterio de ARCA (RG 4540):** toda nota se asocia a **una o más facturas** del mismo cliente o proveedor y de la misma letra, **o al período que ajusta**. Las dos clases se tratan igual. Si las facturas son anteriores al sistema se tilda «anteriores al sistema». Reemplaza el campo de una sola factura de la 1.68. En la base: `facturas_afectadas`, `periodo_ajustado` y `afecta_previa` (sql/24).
- **Saldos:** una nota de crédito con varias facturas se aplica a cada una hasta su total, por orden de fecha. El saldo a cobrar y a pagar de cada factura baja con sus notas.
- **Facturas:** cada nota muestra «Corrige 0001-… +2», «Ajusta marzo 2026», «Factura anterior al sistema» o «Sin factura asociada». **Vincular notas** asocia las notas de crédito cuyo total coincide con una sola factura. Con Modificar se elige a mano.
- **Facturas recopiladas:** las notas que no se pueden vincular solas se cargan igual y el aviso cuenta cuántas quedaron sin asociar.
- **Oficina:** Dir. Adm. avisa de las notas de crédito y de débito sin asociar, solo desde el 1/10/2026.

## Codes 1.70 — Control de facturas
- **Notas vinculadas:** 29 notas de crédito/débito se asociaron solas a la única factura con su mismo total (mismo cliente, lado y letra, fecha anterior). Quedan 41 sin asociar (varias facturas con el mismo total, o sin factura que coincida): se eligen con Modificar.
- **Vera Suasnavar 2001-4623:** el IVA estaba cargado como $225.000 con otros tributos −$185.950. Corregido a IVA $39.049,59 y otros $0 (neto $185.950,41, total $225.000).

## Codes 1.71 — Facturas borradas vuelven a recopiladas
- **Error:** al borrar una factura, su fila en Facturas recopiladas seguía en «cargada» sin factura. El aviso decía «figura cargada desde el mail pero no está en Facturas» (B 120, NC_B 17 y otras).
- **Arreglo:** al borrar una factura, su recopilada vuelve a «pendiente» y se puede cargar de nuevo (sql/25). Se corrigieron las 10 que ya estaban así (DGA B 120 ×3, NC_B 17, B 117 Vialidad, NC_C 1899 y otras de compras).

## Codes 1.72 — Oficina: urgencias que se actualizan solas
- **«Faltan comprobantes» (Compras):** ya no cuenta lo que se aplicó a una factura. Antes comparaba los pagos de octubre en adelante con las facturas de octubre en adelante, y un pago aplicado a una factura anterior seguía figurando como faltante (Lo Bruno SA: $297,5 M aplicados a facturas de febrero y marzo). Ahora compara el pago sin aplicar contra la factura sin cubrir.
- **Tiempo real:** el cambio de aplicaciones (`transaccion_facturas`) y de facturas recopiladas ahora avisa a todas las pantallas abiertas (sql/26: publicación realtime). La Oficina se vuelve a analizar sola al aplicar un comprobante, cargar o borrar una factura, sin recargar.

## Codes 1.73 — «Faltan comprobantes» solo desde noviembre 2026
- **Compras (Oficina):** el aviso «pagos por X y facturas cargadas por Y. Faltan comprobantes» ahora mira solo pagos desde el 1/11/2026. Los pagos anteriores no se controlan contra facturas, porque no se va a revisar si lo anterior a noviembre está pagado o facturado.
- El resto de los controles siguen mirando desde el 1/10/2026.

## Codes 1.74 — El Director Ejecutivo evalúa «faltan comprobantes» desde noviembre 2026
- **Director Ejecutivo (chat):** ya no reclama ni cuenta como faltante ningún pago anterior al 1/11/2026, ni pide verificar si lo anterior a noviembre está pagado o facturado. El resto de sus controles siguen desde el 1/10/2026 (combustible y maquinaria, también con fechas anteriores).
- Función `director` actualizada y el contexto que le manda la Oficina lo aclara.

## Codes 1.75 — Cheques: pestaña «Pagados»
- **Cheques y Echeqs:** la pestaña por defecto (ahora «Pendientes») muestra solo los que siguen en cartera o emitidos, sin los ya pagados o cobrados.
- Nueva pestaña **«Pagados»** con los cheques y echeqs marcados como pagados o cobrados (los más recientes primero); ahí el dueño puede «Deshacer». «Todos» sigue mostrando todo.

## Codes 1.76 — Calendario: eliminar lo hecho / pagado, con confirmación y también en Google
- **Eventos:** solo se pueden eliminar los que están marcados como hechos (antes se podía eliminar cualquiera). Al apretar «Eliminar» pregunta «¿Seguro?» y recién ahí se borra, del sistema y del Google Calendar compartido.
- **Cheques y echeqs pagados o cobrados:** en el calendario se pueden tocar y «Eliminar del calendario» (con pregunta de seguridad). Se sacan del calendario del sistema y del Google Calendar compartido; el cheque NO se borra: sigue en Cheques → Pagados y en sus transacciones. Si se «deshace» el pago, vuelve a aparecer.
- Base: columna `cheques.oculto_cal` y trigger `trg_cheque_oculto_cal` (migraciones 27 y 28).

## Codes 1.77 — Calendario: un evento borrado en el sistema ya no «resucita» desde Google
- Si se borraba un evento del sistema justo antes de que el script de Google corriera, el evento todavía estaba en Google y se volvía a importar (quedaba como nuevo). Ahora la función `calendario` ignora los eventos que están esperando ser borrados en Google.

## Codes 1.78 — Calendario: las tareas hechas se eliminan solas a las 48 horas
- Un evento marcado como **hecho** se elimina solo, del sistema y del Google Calendar compartido, 48 horas después de marcarlo (el control corre cada hora). Si se vuelve a pendiente antes, no se borra.
- Los 4 que ya estaban hechos empiezan a contar desde hoy (11-nov).
- El formulario del evento lo avisa.

## Codes 1.79 — Calendario: eventos que se repiten y avisos antes del evento
- **Se repite:** al crear un evento se puede elegir todos los días / todas las semanas (con los días L M X J V S D) / todos los meses / todos los años, **cada N** (ej. cada 3 días, cada 2 semanas) y **cuándo termina** (nunca, un día, o después de N veces). Se cargan las repeticiones de los próximos ~4 meses y cada día se renueva solo.
- Cada repetición es un evento normal (se ve en el sistema y en Google Calendar, se marca hecho y se borra a las 48 h). Se puede cortar la repetición con «Eliminar este y los siguientes».
- **Avisarme:** a la hora, 10 o 30 min, 1 o 3 horas, 1 o 2 días, 1 semana antes. El aviso sale por Telegram al grupo de CODES (los eventos de todo el día cuentan desde las 9:00).
- Los eventos con serie muestran ↻ y los que tienen aviso 🔔.
- Por ahora: editar un evento de la serie cambia solo ese día (no toda la serie).

## Codes 1.80 (11-nov-2026)
- Aviso semanal de combustible: todos los miércoles a las 10:00 el Director Ejecutivo avisa al dueño y a los contadores (aviso en el sistema + Telegram) con el resumen del combustible de las máquinas.
- El aviso trae el botón «Descargar resumen»: Excel con hojas Por mes, Por máquina, Por obra y Mes-máquina-obra (cargas, litros, total $, precio medio por litro).
- Mismo botón en la pantalla Combustible.
- El Director Ejecutivo ahora sabe de este aviso y lo confirma si se le pregunta.

## Codes 1.81 (11-nov-2026)
- Calendario: botón «Seleccionar varios». Se tocan los eventos y cheques pagados que se quieran (☐/☑) y se pueden **marcar como hechos** o **eliminar** todos juntos, con pregunta de seguridad.
- «Elegir todos los hechos/pagados del mes» para limpiar el mes de una vez.
- Eliminar sigue las mismas reglas: solo se borran eventos hechos y cheques pagados (también del Google Calendar compartido). Lo que no cumpla no se toca y se avisa.

## Codes 1.82 (11-nov-2026)
- Director Ejecutivo con una IA más potente (Claude Opus 5.5, con respaldo automático al modelo anterior si falla), respuestas más largas y razonamiento más profundo, y rol de coordinador de alertas e informes.

## Codes 1.83 (11-nov-2026)
- El Director Ejecutivo ahora puede **consultar la base de datos** (solo lectura) para responder cualquier pregunta con datos reales, sin depender del resumen de pantalla.
- Puede **entregar planillas de Excel**: pedile por ejemplo «Excel del combustible por máquina y obra», «ingresos de la obra Loreto» o «gastos de Mercado Pago». Aparece un botón «Descargar Excel» debajo de su respuesta.
- No tiene acceso a sueldos, usuarios, claves ni copias de seguridad, y no puede cargar, modificar ni borrar nada.
- Nuevas sugerencias en el chat del Director.

## Codes 1.84 (11-nov-2026)
- Saldos de las cuentas (Bancos, Cajas, Mercado Pago): verde si están en positivo, rojo si están en negativo (en cero queda neutro).

## Codes 1.85 (12-nov-2026)
- Nueva pantalla **Administración → Contratistas**: cada contratista (proveedor) agrupado por obra o Administración, en solapas que se pueden minimizar. Muestra la tarea, el valor del contrato, el fondo de reparo, lo pagado y el saldo (contrato − pagado), con barra de avance de pago.
- **Fondo de reparo opcional**: porcentaje a elegir al cargar el contratista (se carga también desde Ingeniería). Con fondo, el saldo indica cuánto está libre para pagar y cuánto queda retenido.
- **Enganchado con Transacciones**: los pagos salen solos de los egresos cargados con ese proveedor; «Ver pagos» abre la lista y cada pago se puede tocar para ver la transacción.
- Se pueden cargar contratistas de **Administración** (no solo de obras). Descarga en Excel.
- Son los mismos contratistas de Ingeniería / Obras: lo que se carga en una pantalla aparece en la otra.

## Codes 1.86 (12-nov-2026)
- Contratistas: dentro de **Editar** hay un botón **Eliminar contratista** (con confirmación; el dueño y el ingeniero). Los pagos cargados en Transacciones no se borran. Si el contratista tiene certificaciones o anticipos, primero hay que eliminarlos o marcarlo como finalizado.
- Contratistas viejos: botón **Imputar pago** en cada contratista. Muestra los egresos ya cargados que todavía no cuentan para ningún contratista (con buscador por proveedor, concepto, Nº o monto), se tildan los que correspondan y se imputan. No modifica la transacción.
- En «Ver pagos» los pagos imputados a mano se marcan y se pueden **Quitar**.

## Codes 1.87 (12-nov-2026)
- Los **contadores** ahora pueden cargar, editar, eliminar e imputar pagos a contratistas (pantalla Administración → Contratistas), igual que el dueño y el ingeniero. El resto de Ingeniería (obras, certificaciones, avance) sigue como estaba.
- Si el contratista tiene un ítem de Avance de obra asignado, el contador no puede eliminarlo: primero lo tiene que quitar el dueño o el ingeniero.

## Codes 1.88 (16-nov-2026)
- Recibos de sueldo: nueva opción **Obra social · diferencial jornada parcial (3 %)**. Aparece al elegir *Media jornada* (viene tildada y se puede destildar). Descuenta el 3 % del total remunerativo como aporte adicional del trabajador (art. 92 ter inc. 4 de la Ley de Contrato de Trabajo), después de la obra social del 3 % común.
- Se muestra como línea propia en el recibo (pantalla, impresión y PDF) y en el gráfico del costo laboral entra dentro de «Obra social». No cambia los recibos ya emitidos ni los de jornada completa o por hora.

## Codes 1.89 (16-nov-2026)
- Convenio **UECARA 660/13**: nuevo **adicional por título** (art. 33.2) con tres niveles: A (universitario, terciario de pre-grado o tecnicatura), B (secundario técnico) y C (secundario de otros planes). Los importes se editan en Control Sueldos → Convenios → Parámetros.
- En el legajo hay un campo **Título (adicional del convenio)**. El recibo suma la línea «Adicional por título» (se paga entero en mensual, la mitad en quincena y proporcional en media jornada, igual que la antigüedad). Es remunerativo, así que entra en la base de aportes.
- Importes cargados (estimados sobre la escala de octubre 2026 con el +1,8 %, como la antigüedad): A $77.105 · B $65.755 · C $52.663. Verificar contra la planilla oficial del acuerdo sep–nov 2026 y corregir si difieren.

## Codes 1.90 (17-nov-2026)
- Recibos: al imprimir o guardar en PDF ya no se corta el encabezado (título y logo). Ahora el margen lo maneja la propia impresión (14 mm arriba, 11 mm a los costados y 12 mm abajo) en lugar de un margen dibujado dentro de la hoja, y el logo y los datos de la empresa se acomodan sin pisar el título aunque el domicilio sea largo.
- Se sacó el alto fijo de la hoja que recortaba lo que no entraba: si un recibo es muy largo, ahora sigue en una segunda hoja en vez de cortarse. Un recibo normal entra completo en una A4.

## Codes 1.91 (18-nov-2026)
- Formas de pago: **Banco Patagonia** sale ahora como cuenta predeterminada en «Sale de» para todos los medios que salen de un banco (echeq y cheque propios, transferencia, débito, extracción), no solo en transferencias. Antes, al elegir echeq propio, aparecía el primer banco de la lista. Se puede cambiar igual con el desplegable.

## Codes 1.92 (18-nov-2026)
- Transacciones: nuevo filtro **Usuario**. Elegís un usuario de la lista (solo aparecen los que cargaron transacciones) y se muestran únicamente las transacciones que cargó ese usuario. Funciona junto con los demás filtros, se ve en los totales («usuario …») y también respeta la descarga a Excel. «Todos los usuarios» lo saca.

## Codes 1.93 (20-nov-2026)
- Resumen diario de maquinaria: el aviso ahora es un cartel corto con el título y el botón **Descargar informe**, que baja un PDF con el detalle de cada máquina (horas de motor, km, service, combustible cargado y acumulado por obra) y el bloque de atención (service, equipos que no se prendieron o no reportan). El mismo PDF llega al grupo de Telegram.

## Codes 1.94 (20-nov-2026)
- Inicio: nueva **campanita 🔔** arriba a la derecha, sobre «Cheques a vencer». El numerito rojo cuenta las notificaciones sin leer. Al tocarla se abre «Notificaciones de hoy» con las nuevas y las que ya marcaste como leídas hoy, y cada una tiene el botón **Volver a marcar como nueva**.
- «Entendido» en una notificación ya no la borra: queda como leída y se puede volver a ver desde la campanita durante el día.
- Se restauraron para Facundo las notificaciones de hoy que se habían borrado (Informe de Impuestos aprobado, Resumen diario de maquinaria 19/11 y el aviso de IVA).

## Codes 1.95 (20-nov-2026)
- Inicio: la franja de arriba ahora es una **animación 3D del equipo de obra** (excavadora cargando el camión, camión que descarga, niveladora, rodillo y topadora trabajando). Es liviana y se adapta a cada PC: arranca a 30 cuadros por segundo y baja sola la calidad (menos cuadros y menos partículas) si la máquina no da abasto; si anda sobrada, la vuelve a subir.
- Solo corre cuando se ve: se detiene al irse de Inicio, al cambiar de pestaña del navegador o si queda fuera de pantalla. Respeta «reducir movimiento» del sistema (queda una imagen fija).
- Botón ⏸/▶ abajo a la derecha de la animación para pausarla; queda guardado en esa PC.

## Codes 1.96 (20-nov-2026)
Versión celular (pantallas de hasta 860 px); en la compu no cambia nada.
- **Menú al costado:** la barra de pestañas de arriba se reemplazó por un botón de tres rayitas que abre el menú desde la izquierda. Se cierra al elegir una sección, tocando el fondo gris, con las rayitas o con Esc.
- **Inicio:** la animación de máquinas no se muestra en el celular (más lugar para la información y nada de consumo). El cartel de bienvenida es más corto: fecha sola, campanita en la esquina y los tres datos (obras, pendiente de cobro, cheques) en una sola fila.
- **Transacciones:** los filtros arrancan plegados detrás del botón **Filtros**, que muestra cuántos hay puestos. Queda a la vista el buscador y la lista.
- **Botón flotante «+»** abajo a la derecha para cargar una nueva transacción (no aparece para quien no puede cargar ni dentro de «Nueva transacción»).
- **Calendario y Cheques y Echeqs:** los siete días entran en el ancho del celular; antes se salían de la pantalla. Al tocar un evento o cheque se abre el detalle completo como siempre.
- El cartel «Hola, …» al ingresar ahora dura 5 segundos (los demás avisos siguen igual).

## Codes 1.97 (20-nov-2026)
- **Recordarme en este dispositivo:** nueva casilla en el ingreso (viene tildada). Con la casilla tildada, la sesión queda guardada en el celular o la compu y el sistema **no vuelve a pedir email y contraseña** al abrirlo otro día. Sin tildar (por ejemplo en una compu compartida), la sesión se cierra al cerrar la pestaña, como antes. **Salir** siempre borra la sesión guardada. El sistema recuerda la última elección de la casilla.
- **Ingreso más cómodo en el celular:** formulario armado como el que esperan el autocompletado del celular y el llavero (Face ID / huella), con los campos de usuario y contraseña bien identificados y el botón **Ingresar** visible dentro del formulario. Se toma lo que completa el celular aunque no avise, y el Enter envía el formulario. Botón **Ver** para mostrar la contraseña, campos y botón más grandes para el dedo, y la pantalla arranca arriba para que el teclado no tape el formulario.

## Codes 1.98 (20-nov-2026)
- Ingreso: mientras el sistema verifica el usuario («Un momento…») el campo de contraseña muestra los puntitos en vez de verse vacío. Si hay un error, el campo vuelve a quedar vacío.

## Codes 1.99 (20-nov-2026)
- **Ingreso mucho más rápido** (se nota sobre todo en el celular): al entrar, el sistema cargaba todos los datos dos veces a la vez y después hacía unos 15 pedidos al servidor uno detrás del otro. Ahora carga una sola vez y pide a la vez todo lo que no depende de lo demás (papelera, auditoría, avisos, sueldos, estaciones, etc.). En una prueba simulada con 200 ms por pedido, el ingreso pasó de 3,8 s a 0,9 s y los pedidos al servidor, de 79 a 39. También acelera abrir el sistema cuando la sesión quedó recordada. Los datos que se ven son los mismos.

## Codes 2.00 (20-nov-2026)
- **Nueva portada de ingreso** (compu y celular): fondo oscuro con destello rojo y grilla de plano, tarjeta de ingreso centrada con efecto vidrio y, abajo, el equipo de máquinas trabajando. La portada es siempre oscura, aunque el dispositivo esté en modo claro. En laptops de pantalla baja la tarjeta se achica para no tapar las máquinas. En el celular la tarjeta va arriba y las máquinas, abajo.
- **Máquinas en una sola fila y sin cruces** (ingreso e Inicio): niveladora, rodillo y topadora con su tierra a la izquierda; el camión va en reversa hasta la tierra, descarga pegado a ella y vuelve a cargar junto a la excavadora, que pasó a la derecha y mira hacia el camión. Antes el camión recorría un carril de adelante y se superponía con las otras máquinas.
- La escena del ingreso se cambia sola por la del Inicio al entrar y vuelve al salir.

## Codes 2.01 (20-nov-2026)
- Portada de ingreso en la compu: la maquinaria se achicó (queda centrada, con un ancho máximo) para que se vea más prolija. El piso y la ruta siguen de punta a punta y los costados se difuminan en pantallas muy anchas. El celular quedó igual.

## Codes 2.02 (25-nov-2026)
- **Nueva pestaña Cotizaciones** (Ingeniería): arma presupuestos de movimiento de suelo, desbosque, base estabilizada y horas de máquina. Trae precios por defecto basados en los pliegos de Vialidad, actualizados por inflación y por el precio del gasoil de hoy (el aumento del combustible se aplica en proporción). Los precios, el gasoil base, la inflación, el peso del combustible y el nombre de cada concepto se pueden editar; los cambios se guardan y los ven todos los que manejan Ingeniería. Botón para volver a los precios por defecto.
- **Armar cotización:** cantidades por ítem, movilización (3,75 % por defecto) y margen opcional, con el total a la vista.
- **Descargar presupuesto en PDF:** documento para el cliente con franjas rojas, logo y datos de CODES, datos de la obra (obra, comitente, ubicación, localidad, fecha), tabla de ítems, monto total y nota. Cada ítem admite una descripción para el cliente. Se guarda desde la impresión del navegador («Guardar como PDF»).
- Nueva tabla `cotizador_config` en la base de datos, con permisos y sincronización en vivo.
- Pendiente de confirmar: precio del gasoil de ene-2026 y may-2025 en Santiago, y precios de hora de máquina (quedan en blanco).

## Codes 2.03 (25-nov-2026)
- **Cotizaciones con solapitas:** los paneles (Precios por defecto, Hora de máquina, Armar cotización) se pueden plegar y desplegar tocando su título. El sistema recuerda en ese equipo cuáles dejaste cerrados.
- Se quitó el panel «Gasoil de hoy»: el precio del litro que se usa para actualizar los precios es el que se carga en Combustible, y se muestra arriba de «Precios por defecto».

## Codes 2.04 (25-nov-2026)
- **Cotizaciones · tabla de precios más clara:** ahora muestra *Trabajo, Unidad, Precio, Precio sugerido y Peso del combustible*.
  - **Precio:** el que se usa para cotizar y se puede modificar. Si se deja vacío, se usa el sugerido.
  - **Precio sugerido:** lo calcula el sistema (precio del pliego × suba del gasoil × inflación) y lo actualiza una vez por semana con el gasoil cargado en Combustible. Al pasar el mouse (o tocar, en el celular) aparece cómo se calculó. Si se cambia un dato del cálculo, se recalcula en el momento.
  - **Peso del combustible:** lo pone el sistema según el tipo de trabajo, con una explicación al pasar el mouse. En cada presupuesto se puede cambiar en la línea del ítem («Peso comb. (%)») y vale solo para esa línea; el valor del sistema no se toca.
- Los datos que antes estaban en la tabla (precio del pliego, gasoil de esa fecha, inflación y peso) pasaron a una solapa **«Datos del cálculo»**, cerrada por defecto.
- **Ítems propios en Cotizaciones:** botón **«+ Agregar ítem propio»** (concepto, unidad, precio estimado, mes del precio, gasoil de ese mes y peso del combustible). El sistema los mantiene actualizados solo: la inflación sale del IPC del INDEC (el sistema busca los índices nuevos una vez por semana, con los de hoy ya cargados hasta octubre de 2026) y el combustible, del precio que se carga en Combustible. Aparecen en la tabla de precios con su Precio sugerido y se pueden elegir al armar la cotización. Se pueden renombrar y quitar (pide confirmar). Quedan guardados para todos.

## Codes 2.05 (25-nov-2026)
- **Avisos «Corroborar precio» en Armar cotización:** cada ítem muestra en naranja los casos en que el sistema no puede actualizar el precio por inflación o hay algo para revisar: horas de máquina cargadas a mano, precio propio, falta de precio de gasoil en Combustible, gasoil de la fecha del pliego sin confirmar, inflación cargada a mano y desfasada respecto del INDEC, precio sugerido sin renovar hace más de 10 días e IPC cargado con más de 2 meses de atraso. Arriba del botón del PDF aparece un resumen si hay alguno.

## Codes 2.06 (25-nov-2026)
- **Base de precios (nueva pantalla en Ingeniería / Obras):** buscador de los ítems y precios de la revista AYC N.º 485 (noviembre de 2026): 417 de la lista de mano de obra y 155 del análisis de costos (572 en total). Es una base aparte, no se mezcla con los precios de Cotizaciones.
  - Se busca por nombre o por parte de la descripción (todas las palabras tienen que estar). Cada resultado muestra al mismo tiempo el precio sin materiales (solo mano de obra) y con materiales, para compararlos. En cada uno se ve el precio sugerido (precio de la revista actualizado por el IPC del INDEC; al pasar el mouse explica el cálculo), el precio de la revista, un precio editable y su propio botón «+ Agregar». El mismo ítem se puede agregar a la lista con las dos versiones.
  - **Mi lista:** hasta 20 ítems, con cantidad, precio editable y opción con/sin materiales cuando la revista trae los dos (la lista de mano de obra solo trae el precio sin materiales). Se guarda en el navegador.
  - **«Pasar a la cotización»** agrega la lista a «Armar cotización», con avisos «Corroborar precio» (solo mano de obra, precio propio, revista de hace más de 2 meses).
  - **«Actualizar base»** vuelve a leer la base cuando el usuario lo pide.
  - **Revistas:** el dueño y el ingeniero adjuntan el PDF de cada mes; queda guardado como «pendiente de cargar».
- Base nueva en Supabase: tablas `cotiz_items` y `cotiz_revistas` y depósito privado `revistas-precios`. No se tocó `codes-construcciones`.
- Control de la carga: los 572 ítems se revisaron uno por uno contra el PDF (descripción, unidad, rubro y precio) y se corrigieron las descripciones mal leídas, los códigos y el rubro de las carpinterías. Cada ítem tiene un código fijo (el de la revista) que sirve para actualizar solo los números el mes siguiente.
  - Para corroborar con la revista: en 15.1 a 15.5 (carpintería metálica) el total impreso no es igual a materiales + mano de obra; se dejó el total de la revista y los materiales se calcularon como total − mano de obra. En 10.6 el material figura como «1,10» y quedó en 1.311 (total − mano de obra). El 5.12 dice «H ■16» y se leyó como Ø16. Los ítems 18.10 y 18.11 tienen los mismos valores en la revista. El 6.2 aparece dos veces; el segundo quedó como «6.2 bis».

## Codes 2.07 (25-nov-2026)
- **Gastos generales y beneficio en Armar cotización:** dos campos nuevos (%) junto al total. Se suman al precio de cada ítem de la base de precios, porque la revista AYC los trae sin gastos generales ni beneficio (los ítems de Vialidad ya los incluyen y no se tocan). El beneficio se calcula sobre el costo más los gastos generales. En el PDF para el cliente no aparecen como líneas: cada precio unitario ya trae los incrementos y el monto total es el resultado final. Mientras estén en 0, los ítems de la base muestran el aviso «Corroborar precio».
- **Armar cotización:** todos los precios unitarios se pueden cambiar a mano (también los de Vialidad y las horas de máquina) y se escriben con formato de pesos ($ 20.000,00), igual que en el buscador de la base de precios. En los ítems de la base, debajo del precio se ve «Con incrementos» (precio más gastos generales y beneficio). Se sacó la columna «Peso comb. (%)» de las líneas de la cotización.

## Codes 2.08
- Se saca la **Base de precios** (menú, buscador, lista y subida de revistas). En Cotizaciones queda todo a mano.
- **Armar cotización**: cada ítem se carga a mano (descripción, cantidad, unidad y precio unitario). «+ Agregar ítem» suma una línea en blanco.
- Gastos generales y beneficio se suman al precio unitario de cada ítem y no se ven en el PDF (como en 2.07).
- Las líneas que ya estaban armadas con los ítems por defecto se pasan solas a líneas manuales.
- Los datos de la revista siguen guardados en Supabase (`cotiz_items`); no se borró nada de la base.

## Codes 2.09
- Se saca de Cotizaciones la sección «Precios por defecto» (y «Datos del cálculo»). Queda «Hora de máquina» y «Armar cotización».

## Codes 2.10
- Se saca de Cotizaciones la sección «Hora de máquina». Queda solo «Armar cotización».

## Codes 2.11
- Se sacan los carteles naranja «Corroborar precio» de Armar cotización (línea por línea y el aviso de abajo).

## Codes 2.12
- Armar cotización: **Notas al pie** del presupuesto. Se puede agregar y quitar cuantas notas haga falta; en el PDF salen numeradas (Nota 1, Nota 2…) o como «Nota:» si hay una sola. La nota que ya estaba cargada se conserva.

## Codes 2.13
- Armar cotización: la unidad se elige de una lista (m², m³, m, ml, ha, h, día, mes, gl, u, kg, tn, l).

## Codes 2.14
- PDF del presupuesto: el nombre de la obra pasa a ser el título, centrado y más grande, con comitente, ubicación, localidad y fecha en una fila debajo. Los datos de CODES quedan arriba a la izquierda con el logo.
- Al imprimir ya no sale el encabezado del navegador (fecha, hora y título de la página). Se conserva el margen de 10 mm en cada hoja si el presupuesto ocupa más de una.

## Codes 2.15
- **Litros de combustible y aceite**: un punto con una o dos cifras después se toma como coma decimal. «60.5» ahora es 60,5 litros (antes se leía 605). «60.50» es 60,5; «60,5» sigue igual. Con tres cifras después del punto («1.500») se lee como mil quinientos.
- Vale para la carga del operario y para la edición de una carga. Los demás campos de números no cambian.

## Codes 2.16
- **Combustible y Aceite**: las cargas se pueden separar por mes y por obra.
  - Filtros nuevos «Todos los meses» y «Todas las obras» (se suman a máquina y fechas; «Quitar filtros» los saca todos).
  - Dentro de cada obra, las cargas quedan separadas por mes, con una fila de título que muestra cantidad de cargas, litros y total del mes.
  - En el Resumen hay una tabla nueva «Por mes».
  - El Excel de la lista respeta los mismos filtros.

## Codes 2.17
- **Combustible y Aceite**: el mes y la obra ahora se eligen con solapas (botones) en vez de listas desplegables. Fila «Mes» (Todos + cada mes con cargas) y fila «Obra» (Todas + cada obra). La solapa elegida queda oscura.

## Codes 2.18
- **Combustible y Aceite**: cada obra y cada mes se pueden minimizar y agrandar tocando su título (flecha ▾). Minimizado sigue mostrando cantidad de cargas, litros y total.
- Botones «Minimizar todo» y «Agrandar todo» junto a los filtros.

## Codes 2.19
- **Combustible y Aceite**: el título de cada mes se ve más grande y resaltado: nombre del mes en grande, y a la derecha las cargas, los litros y el total en $ (el total en rojo), sobre una franja de color con una línea roja arriba.

## Codes 2.20
- **Combustible y Aceite**: se vuelve al diseño sobrio del título de cada mes, con letra más grande y legible, y los montos quedan **alineados con sus columnas**: los litros del mes bajo «Litros», el tipo de combustible bajo «Combustible» (si hubo más de uno, separados con « / ») y el total bajo «Total». Reemplaza el diseño con franja roja de 2.19.

## Codes 2.21
- **Combustible y Aceite**: el resumen de cada mes separa los litros y los pesos por tipo de combustible (una línea por tipo, alineada con «Litros», «Combustible» y «Total») y cierra con «Total del mes» cuando hubo más de un tipo.

## Codes 2.22
- **Ingresos: retenciones sobre el monto gravado.** Al cargar un ingreso hay una sección con IIBB, seguridad social (SUSS) y anticipo de Ganancias: se pone el porcentaje y el importe se calcula sobre el monto gravado. La forma de pago baja sola (total menos retenciones).
  - Monto gravado: neto de las facturas imputadas; sin factura se estima como el total sin el IVA del 21 % (o el total si es sin factura). Se puede escribir a mano.
  - IIBB lleva jurisdicción; cada retención lleva su Nº de certificado.
- **Modificar un ingreso**: columnas nuevas «Monto gravado», «IIBB %», «Seg. social %» y «Anticipo Ganancias %». El resumen de confirmación muestra cada retención antes y después, y se recalculan la forma de pago y el impuesto D/C. Bloqueadas si el ingreso tiene varias formas de pago, un cheque de terceros o más de una factura.
- En la base se guarda el importe de cada retención (no el porcentaje): al reabrir, el porcentaje se calcula dividiendo por el monto gravado.

## Codes 2.23 — Ingreso neto con retenciones aprobadas por el contador
- El contador carga los montos de retenciones (IIBB, SUSS, Ganancias) y, recién cuando las aprueba, el ingreso pasa a contar por el neto (total − retenciones). Sin aprobar cuenta por el total.
- Casilla "Retenciones revisadas y aprobadas por el contador" al cargar; botones "Aprobar retenciones" / "Quitar aprobación" en el detalle (dueño y contadores). Queda en el historial.
- Si se modifica el total o las retenciones de un ingreso aprobado, se quita la aprobación.
- Lista, totales, Resumen, obras y contratos suman el neto solo de los aprobados; la lista muestra "Bruto" o "Ret. sin aprobar".
- Base: columna `transacciones.retenciones_ok`, `guardar_transaccion` actualizada y función `aprobar_retenciones`. Los ingresos con retenciones ya cargadas quedan sin aprobar.

## Codes 2.24 — Excel por obra con resumen económico y prorrateo
- "Descargar Excel" ahora está dentro de cada obra en Avance de obra, al lado del porcentaje, y baja solo esa obra.
- El Excel de la obra trae las hojas: Resumen económico (situación a hoy, ingresos, gastos por proveedor, resultado por mes), Prorrateo (lo que falta cobrar, cuánto se gastó por cada $100 cobrados, gasto estimado por proveedor y ganancia estimada), Movimientos, y el detalle de avance (ítems y certificaciones).
- Con el logo de CODES, pestañas y encabezados en rojo de marca y pie con los datos de la empresa.
- El resumen económico y el prorrateo solo se incluyen para dueño, contadores y lector; el ingeniero baja solo el avance.
- El generador de Excel ahora soporta estilos, celdas combinadas e imágenes.

## Codes 2.25 — Recibos y Notas
- Nuevo ítem en Administración: **Recibos y Notas**. Dos documentos con el diseño del presupuesto (barra roja, logo y datos de CODES SRL, número, fecha y obra, caja roja con el total), listos para imprimir en A4 o guardar en PDF.
- **Recibo de cobro a clientes**: se puede armar desde un ingreso ya cargado (trae cliente, obra, importe, retenciones y concepto) o a mano. Muestra el total recibido en números y en letras, y las retenciones si las hubo.
- **Nota formal con membrete**: con textos modelo (presentación de certificado, solicitud de pago, ampliación de plazo, reclamo por demora) o en blanco; destinatario, asunto, texto y firma.
- **Numeración correlativa automática** con formato 0001-00000001, una para recibos y otra para notas. La pone la base de datos al emitir, así que no se repite aunque dos personas emitan a la vez. El dueño puede cambiar el punto de venta o el número desde el que se empieza a numerar (para seguir un talonario que ya se usaba).
- Cada documento emitido queda guardado y se puede volver a ver e imprimir. Dueño y contadores emiten; el lector solo mira; solo el dueño anula (con motivo obligatorio). Un número anulado no se vuelve a usar y el documento sale marcado «DOCUMENTO ANULADO».
- Base: tablas `rn_recibos`, `rn_notas` y `rn_config`; funciones `rn_emitir`, `rn_anular` y `rn_config_guardar`; todo queda en Auditoría.
- **Archivo firmado**: nueva pestaña en Recibos y Notas con todos los recibos y notas en una sola lista. Se adjunta la foto o el PDF escaneado del documento firmado (hasta 10 MB, puede haber varios por documento), se abre desde ahí y se filtra por «No firmado» / «Con firmado». En las listas de recibos y notas aparece la marca «Firmado». Dueño y contadores adjuntan; el lector solo mira; solo el dueño puede quitar un archivo.
- La nota tiene el mismo margen interno que el recibo (el texto queda alineado con el de la tabla).
- Base: bucket privado `recibos-notas` y tabla `rn_adjuntos`, con permisos y registro en Auditoría.

## Codes 2.26 — Centros de costo en Recibos y Notas
- El selector «Obra / centro de costo» del recibo y de la nota ahora ofrece todos los centros de costo (Administración general, obras, CODES Maquinaria, campo, USD, etc.; los inactivos se marcan), no solo las obras. En el documento sale «Obra» o «Centro de costo» según corresponda.

## Codes 2.27 — Firma del recibo
- El recibo termina con la línea de firma y el texto «Firma y aclaración», sin otros datos: quien recibe el pago completa a mano su firma, aclaración y datos.
- **Eliminar documentos mal cargados**: en las listas de Recibos y de Notas, solo el dueño tiene el botón «Eliminar» (con confirmación). Borra el documento y sus archivos firmados de forma definitiva y queda en Auditoría. Los contadores no pueden. Para algo ya entregado sigue estando «Anular». Si se elimina el último número emitido, ese número se vuelve a usar.
- **Archivo firmado** separado en «Recibos» y «Notas», y cada uno ordenado por mes (el más reciente arriba), con el resumen de cada mes: cuántos hay, cuántos firmados y cuántos sin firmar.
- Base: función `rn_eliminar` (solo dueño).

## Codes 2.28 — Resumen económico por obra en Administración → Resumen
- El Excel con el resumen económico y el prorrateo de cada obra se baja ahora desde **Administración → Resumen**, en la tabla «Por centro de costo» (y en «Centros finalizados o inactivos»), con un botón «Resumen de obra» al final de la fila de cada obra, después del saldo pendiente. Solo lo ve quien tiene acceso a Administración (dueño, contadores y lector).
- En **Avance de obra** el botón «Descargar Excel» sigue al lado del porcentaje, pero ahora baja solo el avance de esa obra (ítems y certificaciones), sin datos económicos: el ingeniero ya no puede ver ingresos, gastos ni ganancia.

## Codes 2.29 — Resumen de obra también en PDF
- En Administración → Resumen, cada obra tiene ahora dos botones: **Excel** y **PDF**. El PDF lleva el mismo diseño que el presupuesto (logo, datos de CODES, barras rojas) con la situación a hoy, ingresos, gastos por proveedor, resultado por mes y el prorrateo con la ganancia estimada.

## Codes 2.30 — Verificación en dos pasos
- Dueño y contadores ingresan con contraseña **y** un código de 6 números de una app autenticadora (Google/Microsoft Authenticator). La primera vez se muestra un QR para activarla; después solo piden el código.
- Operario/ingeniero/lector: no es obligatorio.
- Base: función `mfa_ok()` lista para exigir el código también del lado del servidor (apagada hasta que todos lo activen).
- Base: se cerraron permisos de usuarios sin sesión y funciones internas (solo las usa el sistema).

## Codes 2.31 — Presupuestos verificables
- Cada presupuesto que se descarga en PDF queda registrado en la base con número (P-0001…) y código de verificación único. Si el contenido no cambió, se reutiliza el mismo número.
- El PDF lleva el número, el código y un QR. Al escanearlo se abre una página pública de CODES con los datos reales (comitente, obra, ítems, precios, total) y el estado (vigente / anulado).
- Cotizaciones → "Presupuestos emitidos": archivo agrupado por fecha (mes) o por cliente, con título de la obra, búsqueda por cliente/título/número/fecha, estado y acceso a la verificación. Solo el dueño puede anular (con motivo).
- Si no se puede registrar el presupuesto, no se genera el PDF.
- Base: tabla `presupuestos_emitidos` (solo se escribe por función), edge function pública `verificar_presupuesto` (máx. 30 consultas por minuto por conexión).

## Codes 2.32 — Eliminar presupuestos anulados
- En Cotizaciones → Presupuestos emitidos, el dueño puede eliminar los presupuestos que están anulados (con confirmación). Los vigentes no se pueden eliminar: primero hay que anularlos.
- Base: función `pz_eliminar` (solo dueño, solo anulados).

## Codes 2.33 — Rubros y títulos en el presupuesto
- Cotizaciones: botón "+ Agregar rubro (título)". Los ítems que siguen quedan dentro del rubro y se numeran 3.1, 3.2… El rubro puede mostrar "Subtotal ítem N" al cerrarse (tilde "Mostrar subtotal").
- "Cerrar rubro" saca del rubro a los ítems que vienen después, que vuelven a numerarse solos. Un rubro sin ítems no sale en el PDF.
- Botones ↑ ↓ para reordenar ítems y rubros.
- El PDF y la página de verificación (QR) muestran los rubros y subtotales.

## Codes 2.34 — Dólar blue y oficial en el Inicio
- Inicio: dos tarjetas nuevas al lado de las cuentas (Blue y Oficial) con venta, compra, variación contra el cierre anterior y gráfico de los últimos 30 días.
- Se actualizan solas cada 5 minutos (y al volver a la pestaña). Si falla la conexión muestra el último dato con el punto en naranja.
- Datos de DolarApi.com y ArgentinaDatos a través de la función `cotizaciones` (guarda 3 minutos para no pedir de más). finanzasargy.com no ofrece conexión pública, los valores pueden diferir unos pesos.

## Codes 2.35 — Tarjetas del dólar abren finanzasargy.com
- Al hacer click en cualquiera de las tarjetas del dólar (Blue u Oficial) se abre https://finanzasargy.com/ en una pestaña nueva.

## Codes 2.36 — Arreglo del botón "Actualizar ahora"
- El botón recargaba con `?v=hora` y eso chocaba con la verificación de presupuestos (`?v=CÓDIGO`): mostraba la pantalla de verificación con "El código tiene 10 letras y números" y el cartel de versión nueva no se iba. Ahora el botón usa otro parámetro (`?act=`).
- Si alguien todavía tiene el botón viejo, el sistema reconoce que `?v=` con 13 números es la hora y lo ignora, así que la actualización también funciona desde las versiones 2.31 a 2.35.

## Codes 2.37 — Dólar más al día
- Las tarjetas del dólar ahora se actualizan cada 1 minuto (antes 5). El punto se pone naranja si pasan más de 5 minutos sin dato nuevo.
- Los valores vienen de CriptoYa (se mueve al minuto y coincide con finanzasargy). Si falla, usa Bluelytics y después DolarApi. Antes usaba DolarApi, que se atrasaba casi una hora en el blue.
- Alertas de Telegram del blue: ahora revisan cada minuto con la misma fuente.

## Codes 2.38 — Recibos de pago a proveedores
- Recibos y Notas: nueva pestaña "Recibos de pago" para dejar constancia de lo que pagamos a proveedores (egresos). Tiene numeración propia, aparte de los recibos de cobro (se puede cambiar el punto de venta y el número inicial).
- Se puede armar desde un egreso ya cargado (trae proveedor, obra, importe, forma de pago y concepto) o cargarlo a mano.
- El documento dice "RECIBO DE PAGO · Abonamos a [proveedor]…", con el total pagado y dos firmas: "Por CODES SRL" y "Recibí conforme" (firma, aclaración y DNI del proveedor).
- Igual que los recibos de cobro: imprimir/PDF, anular (con motivo), eliminar, adjuntar el firmado y verlo en "Archivo firmado". Todo queda en Auditoría.
- Base de datos: tabla `rn_pagos` y serie `pago` en la numeración.

## Codes 2.39 — Checklist del día en Calendario
- Calendario: nuevo panel arriba con la lista del día (tareas, actividades y pagos). Se anota con título, día, hora opcional y, en los pagos, importe en pesos o dólares.
- Cada renglón se tilda como hecho (queda registrado quién y cuándo). Lo que no se tilda queda pendiente y aparece en "Atrasadas sin hacer" hasta que se haga o se elimine.
- Las anotaciones también se ven dentro de cada día del calendario (☐ pendiente, ☑ hecha, contorno rojo si está atrasada); tocarlas abre ese día en la lista. Flechas para ir al día anterior o siguiente.
- Muestra "X de Y hechas" y el total de pagos pendientes del día. Dueño y contadores cargan, tildan y eliminan; el lector solo mira.
- Es solo del sistema (no pasa al Google Calendar). Queda en Auditoría.
- Base de datos: tabla `calendario_tareas` (con permisos, autor y auditoría).

## Codes 2.40 — Varios conceptos no remunerativos en el recibo
- Emisión de recibos: botón "+ Otro concepto no remunerativo". El contador agrega los conceptos que necesite, cada uno con su monto y su detalle, y los quita con "Quitar".
- El campo "No remunerativo ($)" de siempre queda igual; los nuevos se suman abajo, uno por fila.
- Cada concepto aparece como un renglón propio en la liquidación y en el recibo impreso, bajo "Total no remunerativo".
- Como corresponde, no pagan aportes ni contribuciones: suman al neto y al costo laboral, no al total remunerativo.
- Quedan guardados dentro del recibo emitido, así que el recibo se reimprime siempre igual.
- Casilla **"Toda la quincena"** en cada concepto: al tildarla queda cargado solo en todos los recibos de ese período y esa liquidación (mensual, 1.ª o 2.ª quincena). No hay que escribirlo empleado por empleado.
- Con la casilla tildada, si se cambia el monto o el detalle, el cambio vale para los recibos que falten emitir de esa quincena. Los ya emitidos no se tocan.
- Destildarla deja el concepto solo en ese recibo y lo saca del resto. "Quitar" lo saca únicamente del recibo que se está armando.
- Los conceptos de la quincena se comparten entre los contadores en tiempo real y quedan en Auditoría.
- Base de datos: tabla `sueldos_norem_fijos` (con permisos, autor y auditoría), con un concepto por período, liquidación y detalle.

## Codes 2.41 — Los cheques diferidos salen del banco el día que se marcan pagados
- Un cheque o echeq propio ya no descuenta la plata el día que se carga la transacción. El banco baja recién cuando en Cheques y Echeqs se toca **"Ya se pagó"**.
- "Deshacer" devuelve la plata al banco. Un cheque rechazado o anulado nunca descuenta.
- En Inicio, la tarjeta de la cuenta lleva un cartel con el ícono del cheque que solo avisa cuántos hay a debitar, sin importes, así no crece cuando son muchos.
- Al entrar a la cuenta hay un apartado propio: saldo en el banco, comprometido en cheques, queda libre, y la lista de cheques con fecha de pago, número, concepto e importe.
- En el Resumen por período, el egreso del cheque se cuenta en la fecha de pago del cheque, no en la de la transacción. Así el saldo final del Resumen coincide con el de Inicio.
- Los cheques de terceros no cambian: entran y salen de la cartera como antes.
- Efecto al subir: el saldo de Banco Patagonia sube $130.192.388, que es la plata de los 21 cheques emitidos todavía sin debitar.
- Base de datos: la vista `v_saldo_cuentas` sigue la misma regla y suma la columna `cheques_a_debitar`.

## Codes 2.42 — Transacciones de la más nueva a la más vieja, y agrupadas por mes
- En el libro de cada cuenta (Transacciones con una cuenta elegida) las filas estaban de la más vieja a la más nueva, así que lo último quedaba al final. Ahora lo más nuevo va arriba. El saldo de cada fila no cambia y el pie sigue mostrando el saldo final.
- Lo mismo en el detalle del Resumen y en los Movimientos de cada cuenta (ahí el "Saldo inicial" pasa al final de la lista).
- Botón nuevo «Agrupar por mes» en Transacciones y en el resumen de cada cuenta. Pone un título por mes (por ejemplo «Abril - 2026») con la cantidad, los ingresos y los egresos de ese mes. Se puede usar o no, y no se mezcla con «Agrupar por centro».

## Codes 2.43 — Los meses agrupados se abren y se cierran
- En «Agrupar por mes» cada título de mes es una solapa: se toca para abrir o cerrar sus asientos (también con Enter desde el teclado). Lleva una flecha ▸ cerrado / ▾ abierto.
- Automático: si en pantalla hay más de 3 meses, arrancan cerrados todos menos el más nuevo, para que la lista no se haga interminable. Con 3 meses o menos arrancan todos abiertos.
- Cerrar un mes no cambia los totales de abajo: siguen contando todo lo que filtraste.
- Vale para Transacciones, el detalle del Resumen y los Movimientos de cada cuenta.

## Codes 2.44 — La agrupación por mes queda siempre activa
- Se sacó el botón «Agrupar por mes»: ahora las transacciones siempre se ven agrupadas por mes, de más nuevo a más viejo, con solapas que se abren y se cierran (más de 3 meses: cerrados todos menos el más nuevo).
- Vale en Transacciones, en el detalle del Resumen y en los Movimientos de cada cuenta. «Últimas transacciones» de Inicio sigue en lista simple.
- «Agrupar por centro» sigue existiendo: al activarlo reemplaza a la agrupación por mes.

## Codes 2.45 — Regla de oro: un cheque o echeq propio solo resta cuando se da por pagado
- Los libros de cuenta (Transacciones con una cuenta elegida y el resumen de cada cuenta) ya no restan los cheques y echeqs propios que siguen emitidos. Antes el saldo final de la cuenta los restaba aunque Inicio no, y no coincidían.
- Cuando se marca «Ya se pagó», el movimiento aparece en la cuenta con la fecha de pago del cheque, no con la de la transacción.
- Base de datos: un movimiento interno con medio «Otro» puede indicar una sola cuenta. Sirve para ajustes de saldo que mueven la cuenta sin contar como ingreso ni egreso.
- Ajuste único cargado el 14/12 (Nº 2057): $120.389.230,86 en Banco Patagonia, para que el saldo quede igual al del banco ($90.999.377,60 informado por FY) con la regla nueva. Los contadores ya no deben cargar ajustes por echeqs cargados.

## Codes 2.46 — La nota impresa sale sin «NOTA» ni número y fecha
- En la nota impresa o en el PDF ya no figura el título «NOTA» ni el bloque con Número y Fecha. Queda el logo, los datos de CODES, la fecha con el lugar («Santiago del Estero, 16 de diciembre de 2026») y el texto.
- El número y la fecha siguen en el sistema para el control interno: arriba de la vista previa y del documento hay una franja amarilla «Control interno» que no se imprime, y la lista de notas emitidas los sigue mostrando.
- Los recibos no cambiaron.

## Codes 2.47 — La nota con formato formal
- Cartas con letra de documento formal (serif), márgenes más amplios y texto justificado con sangría en cada párrafo, sin cortar las palabras al final de la línea.
- Orden de una carta formal: fecha y lugar a la derecha con punto final, destinatario con «S / D», «Ref.:» en negrita, el saludo «De nuestra mayor consideración:», el texto, el cierre «Sin otro particular, saludamos a Ud. muy atentamente.» y la firma con el nombre en negrita, el cargo y la empresa.
- Se acomoda solo lo que se tipea: espacios dobles, espacio antes de la coma o el punto, y las comillas hechas con dos apóstrofes pasan a comillas dobles (“ ”). El contenido no se cambia.

## Codes 2.48 — Los contadores pueden editar una nota hasta 1 hora después de emitirla
- En Recibos y Notas > Notas aparece el botón «Editar» en cada fila y al abrir el documento, mientras no haya pasado una hora desde que se emitió. Los contadores pueden corregir la fecha, el destinatario, el asunto, el texto, la obra y la firma. El número no cambia.
- Al pasar la hora el botón desaparece. El dueño puede editar siempre, mientras la nota no esté anulada.
- El formulario avisa hasta qué hora se puede corregir.
- Base de datos: función `rn_nota_editar`, que controla la hora en el servidor, así que no se puede saltear cambiando el reloj del equipo. Cada edición queda en la Auditoría como «Modificación».

## Codes 2.49 — PDF del resumen de obra sin prorrateo, y otro botón con prorrateo
- En Resumen por obra, el botón «PDF» ahora baja solo el resumen: situación a hoy, ingresos, gastos por proveedor y resultado por mes. Ya no trae el prorrateo.
- Al lado hay un botón nuevo, «PDF + prorrateo», que agrega la estimación de lo que falta cobrar y la ganancia, como antes.
- La nota al pie solo habla del prorrateo cuando el PDF lo incluye.
- El PDF sin prorrateo cierra con un recuadro «Resultado de la obra al [fecha]» (ingreso neto menos gastos).

## Codes 2.50 — El fondo de cese laboral no incluye el SAC
- En Control Sueldos, al liquidar con SAC (aguinaldo), el fondo de cese laboral (Ley 22.250) se calcula solo sobre lo trabajado. El SAC queda afuera de la base de ese aporte.
- La línea del fondo de cese aclara «sin SAC» cuando se descontó un aguinaldo de la base. Las demás contribuciones (seguridad social, obra social, ART, sindicato, cámaras) siguen calculándose sobre el total, SAC incluido.
- Si una liquidación tiene solo SAC y nada trabajado, no lleva fondo de cese.
- Los recibos ya emitidos no cambian; vale para las liquidaciones nuevas.

## Codes 2.51 — Menos recargas y reintentos cuando la base corta un pedido
- Antes, cada cambio que hacía cualquier persona (por ejemplo emitir un recibo de sueldo) hacía que todas las pantallas abiertas volvieran a bajar todas las transacciones. Con varias personas cargando a la vez, la base se saturaba, cortaba algunos pedidos por tiempo y el sistema se quedaba sin datos.
- Ahora, si lo que cambió son solo los sueldos (empleados, escalas, convenios, recibos), se vuelven a bajar solo los sueldos.
- Para los demás cambios, cada pantalla espera un instante distinto antes de actualizar, así no piden todas en el mismo momento.
- Si la base corta un pedido por tiempo o hay un corte de red, el sistema reintenta hasta 3 veces antes de dar error. Los errores de permisos no se reintentan.

## Codes 2.52 — Columna Ref (conciliado con la realidad)
- Nueva columna «Ref» entre Cliente / Proveedor y Centro en Transacciones, y entre Concepto y Centro en el resumen de cada cuenta. Los contadores y el dueño la tildan en los movimientos que ya coinciden con el banco o la caja; los demás usuarios la ven pero no la pueden tocar.
- Al pasar el mouse por la tilde se ve quién la marcó y cuándo.
- En el resumen de cada banco o caja (Inicio > «Ver resumen») hay una línea chica arriba de los movimientos con «Ref ▾» y cuántos tienen Ref. Lo normal es tildar de a uno. Si hace falta marcar de a muchos, «Ref ▾» abre: lo que se ve con los filtros y fechas actuales, todos los movimientos de la cuenta, o un centro de costo elegido. Cada opción tiene su «Quitar».
- Es una marca por transacción: un movimiento interno entre dos cuentas aparece con Ref en las dos.
- El Excel de Transacciones y el de cada cuenta suman la columna «Ref».
- Base de datos: tabla nueva `transaccion_ref` (quién y cuándo marcó), solo contadores y dueño pueden marcar y quitar. Los cambios de Ref se actualizan en las otras pantallas sin recargar todas las transacciones.

## Codes 2.53 — Beneficiario y Concepto en Cheques
- En Cheques y Echeqs (Listado) hay dos columnas nuevas entre Librador y Fecha pago: «Beneficiario» (el proveedor de la transacción a la que está asociado el cheque; CODES SRL si es un cheque que recibimos) y «Concepto» (lo que anotaron los contadores en esa transacción).
- El Excel de Cheques suma las mismas dos columnas.
- No cambia la base de datos.

## Codes 2.54 — Facturas: filas recibidas bien alineadas
- Se arregló el aspecto de las filas «Recibida» en Facturas: una regla de estilo del login (casilla «Recordarme») las rompía y cada celda quedaba como una caja suelta con anchos distintos. Ahora la tabla se ve ordenada, con columnas alineadas, en modo claro y oscuro.
- Solo visual. No cambia la base de datos.

## Codes 2.55 — Facturas: aviso visible al guardar
Si falla el guardado de una factura (falta elegir el mes de imputación, dato vacío, factura repetida), la pantalla sube sola al aviso rojo y sale un cartel. Antes el aviso quedaba arriba y parecía que el botón no hacía nada.

## Codes 2.56 — Fecha de hoy en Nueva transacción y calendario de Cheques
- Nueva transacción siempre arranca con la fecha de hoy (antes quedaba con el día en que se abrió la página).
- Cheques y Echeqs: la flecha de mes siguiente no avanzaba (chocaba con el botón de meses de IVA); ahora navega a 2027 y siguientes.

## Codes 2.57 — Subir comprobantes (transferencias y echeqs)
- En Nueva transacción hay un botón «Subir comprobantes». Se puede elegir el archivo, arrastrarlo a cualquier parte de la pantalla (por ejemplo desde WhatsApp) o pegarlo con Ctrl/Cmd+V. Acepta PDF y fotos (JPG, PNG), de a uno o varios.
- El sistema lee el comprobante y deja la transacción armada para revisarla y guardarla; no guarda nada solo. Si son varios, los muestra de a uno.
- Lee transferencias (Banco Patagonia, Mercado Pago, etc.) y echeqs emitidos por CODES. Detecta si es ingreso, egreso o movimiento entre cuentas propias (por el CUIT y las cuentas), la cuenta, el proveedor por CUIT o nombre (si no existe, abre «Nuevo proveedor» con los datos), el número de operación (queda en Referencia), y en los echeqs el número y la fecha de pago.
- Avisa lo que hay que revisar (centro de costo, concepto, factura) y si el comprobante parece ya cargado (mismo número de operación o de echeq).
- Función nueva de Supabase `leer_comprobante` (archivos `puente/leer_comprobante.ts` y `puente/comprobante.js`, pruebas en `puente/test_comprobante.mjs`). Solo lee, no escribe en la base. Los PDF del banco con texto se leen sin costo; las fotos y capturas las lee la IA y necesitan el secreto `ANTHROPIC_API_KEY` en Supabase (el mismo del Director). Sin la clave, avisa y los PDF siguen funcionando.

## Codes 2.58 — Subir archivo más discreto
- En Nueva transacción se sacó el recuadro grande de «Subir comprobante». Ahora hay solo un botón chico «Subir archivo» arriba a la derecha. Arrastrar el comprobante a la pantalla y pegarlo con Ctrl/Cmd+V siguen funcionando igual.

## Codes 2.59 — Los comprobantes toman el concepto y la obra del texto
- Al subir o arrastrar un comprobante, el concepto y la obra se toman del nombre del archivo (por ejemplo «Insentivo asado upcn.png» o «Alambre de atar - Loreto.pdf») y, si no hay, de lo que dice el comprobante (motivo de pago, referencia). Los nombres genéricos («WhatsApp Image…», «echeq», «report_95») no cuentan.
- En el aviso del comprobante hay una línea «Texto del mensaje (opcional)»: se pega lo que decía el mensaje de WhatsApp y se completan el concepto y la obra.
- La obra se reconoce por el código (OB04), por una palabra que solo tiene esa obra, o por los apodos (Candelaria → Santo Domingo - Defensas Rio). Si el texto nombra más de una obra no elige ninguna y lo avisa. Siempre pide confirmar el centro de costo.
- No cambia la base de datos.
