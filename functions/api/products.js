const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status,
  headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});

function normalizeProduct(input, existing = {}) {
  const now = new Date().toISOString();
  const features = Array.isArray(input.features)
    ? input.features.map((item) => String(item).trim()).filter(Boolean)
    : String(input.features || '').split(',').map((item) => item.trim()).filter(Boolean);
  return {
    id: existing.id || String(input.id || crypto.randomUUID()),
    name: String(input.name || '').trim(),
    price: String(input.price || '').trim(),
    status: input.status === 'active' ? 'active' : 'draft',
    image: String(input.image || '').trim(),
    youtube: String(input.youtube || '').trim(),
    youtube_id: String(input.youtube_id || input.youtubeId || '').trim(),
    description: String(input.description || '').trim(),
    pix: String(input.pix || '').trim(),
    features: JSON.stringify(features),
    created_at: existing.created_at || now,
    updated_at: now
  };
}

function validate(product) {
  const required = ['name', 'price', 'image', 'youtube', 'description', 'pix'];
  return required.filter((field) => !product[field]);
}

function output(row) {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    status: row.status,
    image: row.image,
    youtube: row.youtube,
    youtubeId: row.youtube_id || '',
    description: row.description,
    pix: row.pix,
    features: JSON.parse(row.features || '[]'),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.DB) return json({ error: 'Banco D1 ainda não foi configurado.' }, 503);

  try {
    if (request.method === 'GET') {
      const { results } = await env.DB.prepare(
        'SELECT * FROM products ORDER BY updated_at DESC'
      ).all();
      return json({ products: results.map(output) });
    }

    if (!['POST', 'PUT', 'DELETE'].includes(request.method)) {
      return json({ error: 'Método não permitido.' }, 405);
    }

    if (request.method === 'DELETE') {
      const id = new URL(request.url).searchParams.get('id');
      if (!id) return json({ error: 'ID do produto é obrigatório.' }, 400);
      await env.DB.prepare('DELETE FROM products WHERE id = ?').bind(id).run();
      return json({ ok: true });
    }

    const body = await request.json();
    if (request.method === 'PUT') {
      const id = String(body.id || '').trim();
      if (!id) return json({ error: 'ID do produto é obrigatório.' }, 400);
      const existing = await env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(id).first();
      if (!existing) return json({ error: 'Produto não encontrado.' }, 404);
      const product = normalizeProduct(body, existing);
      const missing = validate(product);
      if (missing.length) return json({ error: `Campos obrigatórios: ${missing.join(', ')}` }, 400);
      await env.DB.prepare(`UPDATE products SET name=?, price=?, status=?, image=?, youtube=?, youtube_id=?, description=?, pix=?, features=?, updated_at=? WHERE id=?`)
        .bind(product.name, product.price, product.status, product.image, product.youtube, product.youtube_id, product.description, product.pix, product.features, product.updated_at, product.id).run();
      return json({ product: output(product) });
    }

    const product = normalizeProduct(body);
    const missing = validate(product);
    if (missing.length) return json({ error: `Campos obrigatórios: ${missing.join(', ')}` }, 400);
    await env.DB.prepare(`INSERT INTO products (id,name,price,status,image,youtube,youtube_id,description,pix,features,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(product.id, product.name, product.price, product.status, product.image, product.youtube, product.youtube_id, product.description, product.pix, product.features, product.created_at, product.updated_at).run();
    return json({ product: output(product) }, 201);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Erro interno na API.' }, 500);
  }
}
