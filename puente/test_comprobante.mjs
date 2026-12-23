import fs from 'fs';
import { leer, monto } from './comprobante.js';
import assert from 'assert/strict';
const items = JSON.parse(fs.readFileSync(process.argv[2] || '/tmp/items_echeq.json'));
const r = leer(items);
console.log(JSON.stringify(r, null, 1));
assert.equal(r.tipo, 'echeq'); assert.equal(r.importe, 364473.31); assert.equal(r.fecha, '2026-12-23');
assert.equal(r.echeq.numero, '04133838'); assert.equal(r.nro_operacion, '45717084'); assert.equal(r.echeq.fecha_pago, '2027-01-25');
assert.equal(r.destino.titular, 'LO BRUNO SOCIEDAD ANONIMA'); assert.equal(r.destino.cuit, '30-58135828-4');
assert.equal(r.origen.banco, 'Banco Patagonia S.A.'); assert.equal(r.motivo, 'alambre de atar'); assert.equal(r.echeq.modalidad, 'Diferido');
assert.equal(r.hora, '11:12');
assert.equal(monto('$ 500.000,00'), 500000);
// transferencia Patagonia (filas armadas igual que en el PDF del banco)
const T = (rows) => rows.flatMap((c, k) => c.map((s, j) => ({ s, x: j ? 300 : 100, y: 1000 - k * 20, w: 60 })));
const tr = leer(T([['Transferencias Propias a otros'], ['Operación Nro.', '45577847'], ['Control Nro.', 'JMQKYZ9QGR68YE86NV50P3'], ['Estado', 'Ejecutada con éxito'], ['Datos de la Operación'],
  ['Fecha y Hora', '17/12/2026 - 13:17'], ['Cuenta Origen', 'CC $ 284-284020865-000'], ['Titular', 'CODES SRL'], ['CBU', '0000003100033936865281'], ['Titular', 'CODES SRL'],
  ['Importe a Transferir', '$ 500.000,00'], ['Concepto', 'Varios'], ['Referencia', 'mov entre ctas']]));
console.log(JSON.stringify(tr));
assert.equal(tr.tipo, 'transferencia'); assert.equal(tr.importe, 500000); assert.equal(tr.fecha, '2026-12-17'); assert.equal(tr.destino.cbu, '0000003100033936865281');
assert.equal(tr.nro_operacion, '45577847'); assert.equal(leer(T([['Hola'], ['x', 'y']])), null);
console.log('TODO OK');
