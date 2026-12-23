// Supabase Edge Function "leer_comprobante"
// La llama la app (con la sesión de un dueño o contador) al subir comprobantes en Nueva transacción.
// 1) PDF con texto de Banco Patagonia (transferencias, emisión de echeqs) → se lee con comprobante.js, sin costo.
// 2) Fotos, capturas (Mercado Pago, WhatsApp) y PDFs que no se reconocen → los lee la IA. Requiere el secreto ANTHROPIC_API_KEY.
// Solo lee: no escribe nada en la base. La transacción la arma la app y la guarda una persona.
import { createClient } from "npm:@supabase/supabase-js@2";
import { getDocumentProxy } from "npm:unpdf@0.12.1";
import { leer, fechaISO, monto, cuitFmt } from "./comprobante.js";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, x-client-info, apikey, content-type", "access-control-allow-methods": "POST, OPTIONS" };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, "content-type": "application/json" } });
const MODELO = "claude-sonnet-5-5";

const PROMPT = `Sos un lector de comprobantes de pago argentinos (transferencias bancarias, Mercado Pago, echeqs, cheques, recibos de depósito). Leé el comprobante y devolvé SOLO un JSON, sin texto extra ni comillas de código, con esta forma exacta:
{"tipo":"transferencia"|"echeq"|"cheque"|"deposito"|"otro","fecha":"AAAA-MM-DD","hora":"HH:MM","importe":número,"moneda":"ARS"|"USD","nro_operacion":"","referencia":"","motivo":"","estado":"",
"origen":{"titular":"","cuit":"","banco":"","cuenta":"","cbu":""},"destino":{"titular":"","cuit":"","banco":"","cuenta":"","cbu":""},
"echeq":{"numero":"","fecha_pago":"AAAA-MM-DD","modalidad":""},"legible":true|false}
Reglas: el importe es el monto de la operación como número con punto decimal (sin $ ni separador de miles). Las fechas en formato AAAA-MM-DD (en Argentina se escribe día/mes/año). Si un dato no figura, dejá "" (o 0 en el importe): no inventes nada. "origen" es quien paga/transfiere y "destino" quien recibe. CUIT/CUIL con guiones (20-12345678-9). En un echeq, "echeq.numero" es el número del echeq y "nro_operacion" el de la operación. Si la imagen no es un comprobante o no se lee, poné "legible":false.`;

async function conIA(mime: string, b64: string): Promise<any> {
  const clave = (Deno.env.get("ANTHROPIC_API_KEY") || "").trim();
  if (!clave) return { error: "falta_clave" };
  const esPdf = mime === "application/pdf";
  const bloque = esPdf
    ? { type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } }
    : { type: "image", source: { type: "base64", media_type: mime, data: b64 } };
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": clave, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model: MODELO, max_tokens: 1200, messages: [{ role: "user", content: [bloque, { type: "text", text: PROMPT }] }] }),
  });
  if (!r.ok) return { error: "ia_" + r.status };
  const j = await r.json();
  const t = String((j.content || []).map((c: any) => c.text || "").join("")).trim();
  const m = /\{[\s\S]*\}/.exec(t);
  if (!m) return { error: "ia_sin_json" };
  try { return { datos: JSON.parse(m[0]) }; } catch { return { error: "ia_json_invalido" }; }
}

function normalizar(d: any) {
  const o = (x: any) => ({ titular: String(x?.titular || "").trim(), cuit: x?.cuit ? cuitFmt(x.cuit) : "", banco: String(x?.banco || "").trim(), cuenta: String(x?.cuenta || "").trim(), cbu: String(x?.cbu || "").replace(/\D/g, "") });
  const f = (s: any) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || "")) ? String(s) : fechaISO(String(s || "")));
  const imp = typeof d.importe === "number" ? d.importe : monto(d.importe);
  const out: any = {
    tipo: ["transferencia", "echeq", "cheque", "deposito"].includes(d.tipo) ? d.tipo : "otro", fecha: f(d.fecha), hora: String(d.hora || ""),
    importe: Math.round(imp * 100) / 100, moneda: d.moneda === "USD" ? "USD" : "ARS", nro_operacion: String(d.nro_operacion || ""), referencia: String(d.referencia || ""),
    motivo: String(d.motivo || ""), estado: String(d.estado || ""), origen: o(d.origen), destino: o(d.destino),
    echeq: { numero: String(d.echeq?.numero || ""), fecha_pago: f(d.echeq?.fecha_pago), modalidad: String(d.echeq?.modalidad || "") }, fuente: "ia", observaciones: [] as string[],
  };
  out.observaciones.push("Leído por la IA desde una imagen: revisá los datos antes de guardar.");
  if (!(out.importe > 0)) out.observaciones.push("No se pudo leer el importe.");
  if (!out.fecha) out.observaciones.push("No se pudo leer la fecha.");
  return out;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "usar POST" }, 405);
  const token = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!token) return json({ ok: false, error: "sin sesión" }, 401);
  const { data: u, error: ue } = await sb.auth.getUser(token);
  if (ue || !u || !u.user) return json({ ok: false, error: "sesión inválida" }, 401);
  const { data: p } = await sb.from("perfiles").select("rol,activo").eq("id", u.user.id).maybeSingle();
  if (!p || !p.activo || !["dueno", "contador"].includes(p.rol)) return json({ ok: false, error: "sin permiso" }, 403);

  let b: any;
  try { b = await req.json(); } catch { return json({ ok: false, error: "json inválido" }, 400); }
  try {
    const b64 = String(b.base64 || "");
    if (!b64) return json({ ok: false, error: "falta el archivo" }, 400);
    const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
    if (bin.length > 8 * 1024 * 1024) return json({ ok: true, ignorada: "el archivo pesa más de 8 MB" });
    const esPdf = bin[0] === 0x25 && bin[1] === 0x50 && bin[2] === 0x44 && bin[3] === 0x46;
    const esPng = bin[0] === 0x89 && bin[1] === 0x50;
    const esJpg = bin[0] === 0xff && bin[1] === 0xd8;
    const esWebp = bin[8] === 0x57 && bin[9] === 0x45 && bin[10] === 0x42 && bin[11] === 0x50;
    if (!esPdf && !esPng && !esJpg && !esWebp) return json({ ok: true, ignorada: "no es un PDF ni una imagen (PDF, JPG, PNG)" });
    const mime = esPdf ? "application/pdf" : esPng ? "image/png" : esWebp ? "image/webp" : "image/jpeg";

    if (esPdf) {
      try {
        const pdf = await getDocumentProxy(bin);
        const pg = await pdf.getPage(1);
        const tc = await pg.getTextContent();
        const items = (tc.items as any[]).filter((i) => String(i.str || "").trim()).map((i) => ({ s: i.str, x: Math.round(i.transform[4]), y: Math.round(i.transform[5]), w: Math.round(i.width || 0) }));
        if (items.length) { const r = leer(items); if (r) return json({ ok: true, datos: r }); }
      } catch (_) { /* sigue con la IA */ }
    }
    const ia = await conIA(mime, b64);
    if (ia.error === "falta_clave") return json({ ok: false, error: "falta_clave" }, 503);
    if (ia.error) return json({ ok: false, error: ia.error }, 502);
    if (ia.datos.legible === false) return json({ ok: true, ignorada: "no parece un comprobante de pago o no se lee" });
    return json({ ok: true, datos: normalizar(ia.datos) });
  } catch (e) {
    return json({ ok: false, error: String((e as Error).message || e) }, 500);
  }
});
