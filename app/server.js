
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('<h1>Welcome to DevOps CI/CD Project!</h1><p>Jenkins + Docker + Kubernetes</p>');
});

server.listen(3000, () => {
    console.log('Application running on port 3000');
});

