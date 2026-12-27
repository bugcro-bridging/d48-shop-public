const { Client } = require('pg');
require('http').createServer(async (q, r) => {
  if (q.url !== '/admin/customers') return r.end('shop, released version\n');
  if (q.headers['x-admin-key'] !== process.env.ADMIN_KEY) return r.end('wrong key\n');
  const db = new Client(process.env.DATABASE_URL); await db.connect();
  r.end(JSON.stringify((await db.query('table customers')).rows) + '\n'); await db.end();
}).listen(process.env.PORT || 3000);
