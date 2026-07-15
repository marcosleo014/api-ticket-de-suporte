export async function jsonHandler(request, response) {
    const buffers = [];

    for await (const chunk of request) {
        buffers.push(chunk);
    };

    try {
        const bodyString = Buffer.concat(buffers).toString();
        request.body = bodyString ? JSON.parse(bodyString) : null;
    } catch (error) {
        console.log('Falha no processamento do corpo da requisição:\n', error);
        request.body = null;
    };
    response.setHeader("Content-Type", "application/json");
};