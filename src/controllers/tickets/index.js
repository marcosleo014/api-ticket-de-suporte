export function listTickets({request, response, database}) {
    let tickets = database.select('tickets');

    const { status = null } = request.query;
    if (status) {
        tickets = tickets.filter(ticket => {
            return ticket.status === status;
        });
    };

    return response.end(JSON.stringify(tickets));
};