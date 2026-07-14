import http, { request } from 'node:http';

const PORT = 3333;

http.createServer(async (request, response) => {

}).listen(PORT);

console.log(`Servidor HTTP rodando na porta ${PORT}`);