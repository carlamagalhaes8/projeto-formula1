import fastify from 'fastify';

const server = fastify({logger: true});

const teams = [
    {id: 1, name: 'Mercedes', base:"UK"},
    {id: 2, name: 'Red Bull', base:"Austria"},
    {id: 3, name: 'Ferrari', base:"Italy"}
];

const drivers = [
    {id: 1, name: 'Airton Senna', team: 'McLaren'},
    {id: 2, name: 'Michael Schumacher', team: 'Ferrari'},
    {id: 3, name: 'Lewis Hamilton', team: 'Mercedes'}
];

server.get('/teams', async (request, response) => {
    response.type("application/json").code(200);
    return [
        {teams}
    ]});

server.get('/drivers', async (request, response) => {
    response.type("aplication/json").code(200);
    return [
        {drivers},
    ]
});

server.listen({port: 3333}, () => {
    console.log('HTTP server is running');
});