import http from 'node:http';

import { jsonHandler } from './middlewares/jsonHandler.js';
import { routeHandler } from './middlewares/routeHandler.js';

const PORT = 3333;

http.createServer(async (request, response) => {
    await jsonHandler(request, response);
    await routeHandler(request, response);
})
.listen(PORT);

console.log(`Servidor HTTP rodando na porta ${PORT}`);