import { routes } from '../routes.js';
import { extractQueryParams, extractRouteParams } from '../utils/parserUrl.js';
import { Database } from '../database/Database.js';

const database = await Database.create();

export function routeHandler(request, response) {
    const [path, queryString] = request.url.split('?');

    const route = routes.find(route => {
        return (
            route.method === request.method &&
            route.pathRegex.test(path)
        );
    });

    if (route) {
        request.params = extractRouteParams(path, route.pathRegex);
        request.query = extractQueryParams(queryString);

        return route.controller({request, response, database});
    };

    return response.writeHead(404).end('Rota não encontrada');
};