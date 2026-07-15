export function closeTicket({request, response, database}) {
    const { id } = request.params;

    const ticketClosed = database.update('tickets', id, {status: "closed"});

    if (!ticketClosed) {
        response.writeHead(404, {
            'Content-Type': 'application/json'
        });
        return response.end(JSON.stringify({
            'message': 'Ticket não encontrado'
        }));
    }

    response.writeHead(200, {
        'Content-Type': 'application/json'
    });
    return response.end(JSON.stringify(ticketClosed));
};