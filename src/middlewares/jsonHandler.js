export async function jsonHandler(request, response) {
    const buffers = [];

    for await (const chunk of request) {
        buffers.push(chunk);
    };

    try {
        const bodyString = Buffer.concat(buffers).toString();
        request.body = JSON.parse(bodyString);
    } catch (error) {
        request.body = null;
        console.log(error);
    };

    response.setHeader("Content-Type", "application/json");
};