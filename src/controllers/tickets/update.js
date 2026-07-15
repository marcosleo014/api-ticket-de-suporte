export function updateTicket({request, response, database}) {
    const dataUpdate = request.body;
    const { id } = request.params;

    const ticketUpdate = database.update('tickets', id, dataUpdate);

    return response.end(JSON.stringify(ticketUpdate));
};