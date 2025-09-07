import fastify from 'fastify';

const server = fastify({logger: true});

server.get('/teams', async (request, response) => {
    response.type("aplication/json").code(200);
    return [
        {id: 1, name: 'Mercedes'},
    ]
});

server.listen({port: 3333}, () => {
    console.log('HTTP server is running');
});