export function updateTicket({request, response, database}) {
    const { equipment, description } = request.body;

    if (!equipment || !description) {
        response.writeHead(400, {
            'Content-Type': 'application/json'
        });
        return response.end(JSON.stringify({
            'message': 'Os dados enviados não atendem aos requisitos'
        }));
    };

    const dataUpdate = {
        equipment,
        description,
        updated_at: new Date()
    };

    const { id } = request.params;
    const ticketUpdate = database.update('tickets', id, dataUpdate);

    if (!ticketUpdate) {
        response.writeHead(404, {
            'Contente-Type': 'application/json'
        });
        return response.end(JSON.stringify({
            'message': 'Ticket não encontrado'
        }));
    };

    response.writeHead(200, {
        'Content-Type': 'application/json'
    });
    return response.end(JSON.stringify(ticketUpdate));
};