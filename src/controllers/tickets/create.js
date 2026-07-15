import { randomUUID } from 'node:crypto';

export function createTicket({request, response, database}) {
        const { equipment = '', description = '', user_name = '' } = request.body;
        
        if (!equipment || !description || !user_name) {
            response.writeHead(400, {
                'Content-Type': 'application/json'
            });
            return response.end(JSON.stringify({
                message: 'Os dados enviados não atendem aos requisitos'
            }));
        };

        const ticket = {
            id: randomUUID(),
            equipment,
            description,
            user_name,
            status: 'open',
            created_at: new Date(),
            updated_at: new Date()
        };
        
        database.insert('tickets', ticket);

        response.writeHead(201, {
            'Content-Type': 'application/json',
            'Location': `/tickets/${ticket.id}`
        });
        return response.end(JSON.stringify(ticket));
};