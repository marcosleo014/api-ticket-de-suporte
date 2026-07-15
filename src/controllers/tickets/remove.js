export function deleteTicket({request, response, database}) {
    const { id } = request.params;

    const ticketRemoved = database.delete('tickets', id);

    if (!ticketRemoved) {
        response.writeHead(404, {
            'Contente-Type': 'application/json'
        });
        return response.end(JSON.stringify({
            'message': 'Ticket não encontrado'
        }));
    };

    response.writeHead(204);
    return response.end();
};