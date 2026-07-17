import { createRouteRegex } from './utils/parserUrl.js';
import { createTicket } from './controllers/tickets/create.js'
import { listTickets } from './controllers/tickets/index.js'
import { updateTicket } from './controllers/tickets/update.js'
import { closeTicket } from './controllers/tickets/close.js'
import { deleteTicket } from './controllers/tickets/remove.js'

export const routes = [
    {
        // Criar um ticket
        method: 'POST',
        path: '/tickets',
        controller: createTicket
    },
    {
        // Listar tickets
        method: 'GET',
        path: '/tickets',
        controller: listTickets
    },
    {
        // Atualizar um ticket
        method: 'PATCH',
        path: '/tickets/:id',
        controller: updateTicket
    },
    {
        // Fechar um ticket
        method: 'PATCH',
        path: '/tickets/:id/status',
        controller: closeTicket
    },
    {
        // Excluir um ticket
        method: 'DELETE',
        path: '/tickets/:id',
        controller: deleteTicket
    }
].map(route => {
    return {
        ...route,
        pathRegex: createRouteRegex(route.path)
    };
})