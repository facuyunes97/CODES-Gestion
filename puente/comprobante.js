// Lector de comprobantes bancarios con texto (PDF de Banco Patagonia: transferencias y emisión de echeqs).
// Sin dependencias: lo usa la función "leer_comprobante" y se prueba con Node (test_comprobante.mjs).
// Las fotos y capturas (Mercado Pago, WhatsApp) no tienen texto: las lee la IA en la función.
export const CUIT_CODES = '30717002454';

export function monto(s) {
  s = String(s || '').replace(/[^\d.,-]/g, '');
  if (!s) return 0;
  const m = /^(.*?)([.,])(\d{1,2})$/.exec(s);
  const v = m ? parseFloat(m[1].replace(/[.,]/g, '') + '.' + m[3]) : parseFloat(s.replace(/[.,]/g, ''));
  return isNaN(v) ? 0 : v;
}
export function fechaISO(s) {
  const m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || '');
  if (!m) return '';
  const [d, mo, y] = [+m[1], +m[2], +m[3]];
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || y < 2000 || y > 2100) return '';
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
const hora = (s) => (/(\d{1,2}:\d{2})/.exec(s || '') || [])[1] || '';
const dig = (s) => String(s || '').replace(/\D/g, '');
export const cuitFmt = (d) => { d = dig(d); return d.length === 11 ? d.slice(0, 2) + '-' + d.slice(2, 10) + '-' + d.slice(10) : String(d || ''); };

// items: [{s, x, y, w}] (texto, posición y ancho) → filas de celdas, de arriba hacia abajo
export function filas(items) {
  const it = items.filter((i) => String(i.s).trim()).map((i) => ({ ...i }));
  it.sort((a, b) => b.y - a.y || a.x - b.x);
  const rows = [];
  for (const i of it) {
    const r = rows.find((r) => Math.abs(r.y - i.y) <= 4);
    if (r) r.it.push(i); else rows.push({ y: i.y, it: [i] });
  }
  rows.sort((a, b) => b.y - a.y);
  return rows.map((r) => {
    r.it.sort((a, b) => a.x - b.x);
    const cells = []; let fin = -1e9;
    for (const i of r.it) {
      if (cells.length && i.x - fin <= 12) cells[cells.length - 1] += ' ' + i.s; else cells.push(i.s);
      fin = i.x + (i.w || 0);
    }
    return cells.map((c) => c.replace(/\s+/g, ' ').trim());
  });
}

const pares = (rows) => rows.filter((r) => r.length >= 2).map((r) => [r[0].toLowerCase().replace(/[:.]+$/, ''), r.slice(1).join(' ')]);
const primero = (p, re, desde = 0) => { for (let i = desde; i < p.length; i++) if (re.test(p[i][0])) return { v: p[i][1], i }; return { v: '', i: -1 }; };

export function leer(items) {
  const rows = filas(items);
  const texto = rows.map((r) => r.join(' ')).join('\n');
  const p = pares(rows);
  const obs = [];
  if (/ECHEQ\s*-\s*Emisi[oó]n/i.test(texto)) {
    const g = (re) => primero(p, re).v;
    const importe = monto(g(/^importe/));
    const out = {
      tipo: 'echeq', fecha: fechaISO(g(/^fecha de alta/)), hora: hora(texto.match(/Ingresante[^\n]*/i)?.[0] || ''),
      importe, moneda: /d[oó]lar/i.test(g(/^moneda/)) ? 'USD' : 'ARS', nro_operacion: g(/^operaci[oó]n/),
      origen: { titular: g(/^librador/), cuit: '', banco: g(/^banco librador/), cuenta: g(/^cuenta/), cbu: '' },
      destino: { titular: g(/^beneficiario/), cuit: cuitFmt(g(/^documento beneficiario/)), banco: '', cbu: '' },
      motivo: g(/^motivo/), concepto_comprobante: g(/^concepto/), estado: g(/^estado/),
      echeq: { numero: g(/^echeq nro/), fecha_pago: fechaISO(g(/^fecha de pago/)), modalidad: g(/^tipo$/), caracter: g(/^car[aá]cter/) },
      fuente: 'texto',
    };
    if (!(importe > 0)) obs.push('No se pudo leer el importe.');
    if (!out.echeq.numero) obs.push('No se pudo leer el número del echeq.');
    if (!out.destino.titular) obs.push('No se pudo leer el beneficiario.');
    out.observaciones = obs;
    return out;
  }
  if (/Transferencias?\s+Propias|Importe a Transferir/i.test(texto) && /Cuenta Origen/i.test(texto)) {
    const g = (re, d = 0) => primero(p, re, d);
    const co = g(/^cuenta origen/);
    const t1 = g(/^titular/, Math.max(co.i, 0));
    const cb = g(/^cbu/, Math.max(t1.i, 0) + 1);
    const t2 = g(/^titular/, Math.max(cb.i, 0) + 1);
    const imp = g(/^importe/);
    const fh = g(/^fecha y hora/);
    const out = {
      tipo: 'transferencia', fecha: fechaISO(fh.v), hora: hora(fh.v), importe: monto(imp.v), moneda: /u\$s|usd|d[oó]lar/i.test(imp.v) ? 'USD' : 'ARS',
      nro_operacion: g(/^operaci[oó]n/).v, referencia: g(/^referencia/).v, motivo: g(/^concepto/).v, estado: g(/^estado/).v,
      origen: { titular: t1.v, cuit: '', banco: 'Banco Patagonia', cuenta: co.v, cbu: '' },
      destino: { titular: t2.v || t1.v, cuit: '', banco: '', cbu: dig(cb.v) },
      fuente: 'texto',
    };
    if (!(out.importe > 0)) obs.push('No se pudo leer el importe.');
    if (/rechaz|error|no ejecut/i.test(out.estado)) obs.push('El comprobante figura como «' + out.estado + '»: no se concretó.');
    out.observaciones = obs;
    return out;
  }
  return null;
}
