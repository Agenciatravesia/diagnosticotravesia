export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const TOKEN = process.env.AIRTABLE_TOKEN;
  const BASE_ID = process.env.AIRTABLE_BASE_ID;
  const TABLE = process.env.AIRTABLE_TABLE || 'Diagnosticos';

  try {
    const body = req.body;
    const nombre = (body['Nombre']||'') + ' ' + (body['Apellido']||'');
    const correo = body['Correo'] || '';
    const fecha = body['Fecha'] || '';

    const resumen = [
      'CORREO: ' + correo,
      'FECHA: ' + fecha,
      'DEFINICION: ' + (body['Definicion profesional']||''),
      'AUTORIDAD 1: ' + (body['Autoridad 1']||''),
      'AUTORIDAD 2: ' + (body['Autoridad 2']||''),
      'AUTORIDAD 3: ' + (body['Autoridad 3']||''),
      'PROBLEMA: ' + (body['Problema que resuelve']||''),
      'DIFERENCIACION: ' + (body['Diferenciacion']||''),
      'PERCEPCION: ' + (body['Percepcion deseada']||''),
      'OPORTUNIDADES: ' + (body['Oportunidades']||''),
      'NO PROYECTAR: ' + (body['No proyectar']||''),
      'ESTILO: ' + (body['Estilo comunicacion']||''),
      'COMODIDAD: ' + (body['Comodidad exposicion']||''),
      'PREFIERE: ' + (body['Prefiere']||''),
      'TONO: ' + (body['Tono deseado']||''),
      'REFERENTES: ' + (body['Referentes']||''),
      'CONTENIDO PREFERIDO: ' + (body['Contenido preferido']||''),
      'CONTENIDO EVITA: ' + (body['Contenido evita']||''),
      'POST: ' + (body['Post de muestra']||''),
      'TEMAS EVITAR: ' + (body['Temas a evitar']||''),
      'EXPOSICION: ' + (body['Nivel exposicion']||''),
      'FRECUENCIA: ' + (body['Frecuencia publicacion']||''),
      'FORMATOS: ' + (body['Formatos']||''),
      'MARCA COMERCIAL: ' + (body['Percepcion marca comercial']||''),
      'META 12 MESES: ' + (body['Meta 12 meses']||''),
    ].join('\n');

    const response = await fetch(
      'https://api.airtable.com/v0/' + BASE_ID + '/' + encodeURIComponent(TABLE),
      {
        method: 'POST',
        headers: {
          'Authorization': 'Bearer ' + TOKEN,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields: {
            "Nombre": nombre + ' — ' + correo,
            "Notes": resumen
          }
        }),
      }
    );

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json(data);
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
