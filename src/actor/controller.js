import { ObjectId } from 'mongodb';
import { crearDocumento } from '../common/validaciones.js';
import { client, databaseName } from '../common/db.js';
import { Actor } from './actor.js';

export const actorCollection = client.db(databaseName).collection('actores');
const peliculaCollection = client.db(databaseName).collection('peliculas');

export async function handleInsertActorRequest(req, res) {
    let actor;
    let oidPelicula;
    try {
        actor = crearDocumento(Actor, req.body);
        oidPelicula = ObjectId.createFromHexString(actor.idPelicula);
        // Se almacena como texto normalizado; la película conserva su _id ObjectId.
        actor.idPelicula = oidPelicula.toHexString();
    } catch (error) {
        return res.status(400).json({ mensaje: error instanceof TypeError
            ? error.message : 'Id de película mal formado' });
    }
    return peliculaCollection.findOne({ _id: oidPelicula })
        .then(async pelicula => {
            if (!pelicula) return res.status(404).json({ mensaje: 'Película no encontrada' });
            return actorCollection.insertOne(actor)
                .then(resultado => res.status(201).json({ ...actor, _id: resultado.insertedId }));
        })
        .catch(() => res.status(500).json({ mensaje: 'Error al registrar el actor' }));
}

export async function handleGetActoresRequest(req, res) {
    return actorCollection.find({}).toArray()
        .then(actores => res.status(200).json(actores))
        .catch(() => res.status(500).json({ mensaje: 'Error al consultar los actores' }));
}

export async function handleGetActorByIdRequest(req, res) {
    let oid;
    try {
        oid = ObjectId.createFromHexString(req.params.id);
    } catch {
        return res.status(400).json({ mensaje: 'Id de actor mal formado' });
    }
    return actorCollection.findOne({ _id: oid })
        .then(actor => {
            if (!actor) return res.status(404).json({ mensaje: 'Actor no encontrado' });
            return res.status(200).json(actor);
        })
        .catch(() => res.status(500).json({ mensaje: 'Error al consultar el actor' }));
}

export async function handleGetActoresByPeliculaIdRequest(req, res) {
    let idPelicula;
    try {
        idPelicula = ObjectId.createFromHexString(req.params.idPelicula).toHexString();
    } catch {
        return res.status(400).json({ mensaje: 'Id de película mal formado' });
    }
    return actorCollection.find({ idPelicula }).toArray()
        .then(actores => res.status(200).json(actores))
        .catch(() => res.status(500).json({ mensaje: 'Error al consultar los actores de la película' }));
}
