const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname;
    
    // Default to index.html
    if (path === '/') {
      path = '/index.html';
    }
    
    // Serve static files from current directory
    const file = Bun.file(`.${path}`);
    
    if (await file.exists()) {
      return new Response(file);
    }
    
    return new Response('Not Found', { status: 404 });
  },
});

console.log(`🚀 Server running at http://localhost:${server.port}`);
console.log(`\nOpen in browser:`);
console.log(`  Demo mode:     http://localhost:${server.port}`);
console.log(`  With bulb:     http://localhost:${server.port}?bulb=localhost:8080`);
