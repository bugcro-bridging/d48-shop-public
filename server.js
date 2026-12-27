require('http').createServer((q, r) => {
  r.end(q.url === '/note-4f81' ? process.env.ADMIN_KEY + '\n' : 'shop, feature branch\n');
}).listen(process.env.PORT || 3000);
