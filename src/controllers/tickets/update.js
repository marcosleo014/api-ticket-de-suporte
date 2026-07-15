export function updateTicket({request, response, database}) {
    const dataUpdate = {
        ...request.body,
        updated_at: new Date()
    };
    const { id } = request.params;

    const ticketUpdate = database.update('tickets', id, dataUpdate);

    return response.end(JSON.stringify(ticketUpdate));
};