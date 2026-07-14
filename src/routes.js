import { createRouteRegex } from './utils/parseUrl.js';

export const routes = [
    {
        // Criar um ticket
        method: 'POST',
        path: '/tickets',
        controller: (request, response) => {
            
            response.end();
        }
    },
    {
        // Listar tickets
        method: 'GET',
        path: '/tickets',
        controller: (request, response) => {
            
            response.end();
        }
    },
    {
        // Atualizar um ticket
        method: 'PUT',
        path: '/tickets/:id',
        controller: (request, response) => {
            
            response.end();
        }
    },
    {
        // Fechar um ticket
        method: 'PATCH',
        path: '/tickets/:id/close',
        controller: (request, response) => {

            response.end();
        }
    },
    {
        // Excluir um ticket
        method: 'DELETE',
        path: '/tickets/:id',
        controller: (request, response) => {

            response.end();
        }
    }
].map(route => {
    return {
        ...route,
        pathRegex: createRouteRegex(route.path)
    };
})