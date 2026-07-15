export function closeTicket({request, response, database}) {
    const { id } = request.params;

    const ticketClosed = database.update('tickets', id, {status: "closed"});

    return response.end(JSON.stringify(ticketClosed));
};