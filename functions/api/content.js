const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.DB) return json({ error: 'Banco D1 ainda não foi configurado.' }, 503);
  try {
    const url = new URL(request.url);
    const slug = url.searchParams.get('slug');
    if (request.method === 'GET') {
      if (slug === 'home') {
        const row = await env.DB.prepare('SELECT value,updated_at FROM site_content WHERE key = ?').bind('home').first();
        return row ? json({ site: JSON.parse(row.value), updatedAt: row.updated_at }) : json({ error: 'Conteúdo da loja não encontrado.' }, 404);
      }
      if (slug) {
        const row = await env.DB.prepare('SELECT * FROM invitation_content WHERE slug = ?').bind(slug).first();
        return row ? json({ invitation: row }) : json({ error: 'Convite não encontrado.' }, 404);
      }
      const site = await env.DB.prepare('SELECT key,value,updated_at FROM site_content').all();
      const invitations = await env.DB.prepare('SELECT * FROM invitation_content ORDER BY slug').all();
      return json({ site: Object.fromEntries(site.results.map(r => [r.key, JSON.parse(r.value)])), invitations: invitations.results });
    }
    if (request.method !== 'PUT') return json({ error: 'Método não permitido.' }, 405);
    const body = await request.json();
    const now = new Date().toISOString();
    if (body.type === 'site') {
      if (!body.key || typeof body.value !== 'object') return json({ error: 'Conteúdo do site inválido.' }, 400);
      await env.DB.prepare('INSERT INTO site_content (key,value,updated_at) VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at')
        .bind(String(body.key), JSON.stringify(body.value), now).run();
      return json({ ok: true, site: body.value });
    }
    if (body.type === 'invitation') {
      const i = body.invitation || {};
      const required = ['slug','title','description','cover_image','video_url','final_image','audio_url','maps_url','rsvp_url','gifts_url'];
      const missing = required.filter(key => !String(i[key] || '').trim());
      if (missing.length) return json({ error: `Campos obrigatórios: ${missing.join(', ')}` }, 400);
      await env.DB.prepare(`UPDATE invitation_content SET title=?,description=?,cover_image=?,video_url=?,final_image=?,audio_url=?,maps_url=?,rsvp_url=?,gifts_url=?,updated_at=? WHERE slug=?`)
        .bind(i.title,i.description,i.cover_image,i.video_url,i.final_image,i.audio_url,i.maps_url,i.rsvp_url,i.gifts_url,now,i.slug).run();
      return json({ ok: true });
    }
    return json({ error: 'Tipo de conteúdo inválido.' }, 400);
  } catch (error) { return json({ error: error instanceof Error ? error.message : 'Erro interno na API.' }, 500); }
}
