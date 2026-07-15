export function deleteTicket({request, response, database}) {
    const { id } = request.params;

    const ticketRemoved = database.delete('tickets', id);

    return response.end(JSON.stringify(ticketRemoved));
};