export function listTickets({request, response, database}) {
    let tickets = database.select('tickets');

    if (!tickets) {
        response.writeHead(400, {
            'Content-Type': 'application/json'
        });
        return response.end(JSON.stringify({
            message: 'Não foi possível encontrar os registros de tickets'
        }));
    };

    const { status = null } = request.query;
    if (status) {
        tickets = tickets.filter(ticket => {
            return ticket.status === status;
        });
    };

    response.writeHead(200, {
        'Content-Type': 'application/json'
    })
    return response.end(JSON.stringify(tickets));
};