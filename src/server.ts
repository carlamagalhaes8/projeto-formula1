import fastify from 'fastify';
import cors from '@fastify/cors';

const server = fastify({logger: true});

server.register(cors, {
    origin: "*",
    methods: ["GET", "POST"]
});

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

interface driverParams {
    id: string;
}

server.get<{Params: driverParams}>('/drivers/:id', async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
        response.type("application/json").code(404);
        return {message: 'Driver not found'};
    } else {
        response.type("application/json").code(200);
        return {driver};
    }
});

server.listen({port: 3333}, () => {
    console.log('HTTP server is running');
});