import express from 'express';
import cors from 'cors';
import { pathToFileURL } from 'node:url';
import { client } from './src/common/db.js';
import { peliculaRoutes } from './src/pelicula/routes.js';
import { ActorRoutes } from './src/actor/routes.js';

export const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.all('/', async (req, res) => {
    if (req.method !== 'GET') {
        return res.set('Allow', 'GET').status(405).json({ mensaje: 'Método no permitido' });
    }
    return res.status(200).send('Bienvenido al cine Iplacex');
});

app.use('/api', peliculaRoutes);
app.use('/api', ActorRoutes);
app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));
app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({ mensaje: 'El cuerpo de la solicitud no contiene JSON válido' });
    }
    if (error.type === 'entity.too.large') {
        return res.status(413).json({ mensaje: 'La solicitud supera el tamaño permitido' });
    }
    return res.status(500).json({ mensaje: 'Error interno del servidor' });
});

export async function startServer() {
    
    await client.connect()
        .then(() => client.db('admin').command({ ping: 1 }))
        .then(() => console.log('Conexión a MongoDB Atlas establecida correctamente'))
        .catch(async () => {
            console.error('Error al conectar a MongoDB Atlas. Express no se iniciará');
            await client.close();
            throw new Error('No fue posible conectar con Atlas');
        });

    return new Promise((resolve, reject) => {
        const server = app.listen(port, '0.0.0.0', () => {
            console.log(`Servidor Express iniciado en el puerto ${port}`);
            resolve(server);
        });
        server.on('error', async error => {
            console.error(`Error del servidor Express: ${error.code || 'error de inicio'}`);
            await client.close();
            reject(error);
        });
    });
}


if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    startServer().catch(() => { process.exitCode = 1; });
}
