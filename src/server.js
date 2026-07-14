import http, { request } from 'node:http';

import { jsonHandler } from './middlewares/jsonHandler.js';

const PORT = 3333;

http.createServer(async (request, response) => {
    await jsonHandler(request, response);
})
.listen(PORT);

console.log(`Servidor HTTP rodando na porta ${PORT}`);