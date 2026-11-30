import { ObjectId } from 'mongodb';
import { crearDocumento } from '../common/validaciones.js';
import { client, databaseName } from '../common/db.js';
import { Pelicula } from './pelicula.js';

export const peliculaCollection = client.db(databaseName).collection('peliculas');

export async function handleInsertPeliculaRequest(req, res) {
    let pelicula;
    try {
        pelicula = crearDocumento(Pelicula, req.body);
    } catch (error) {
        return res.status(400).json({ mensaje: error.message });
    }
    return peliculaCollection.insertOne(pelicula)
        .then(resultado => res.status(201).json({ ...pelicula, _id: resultado.insertedId }))
        .catch(() => res.status(500).json({ mensaje: 'Error al registrar la película' }));
}

export async function handleGetPeliculasRequest(req, res) {
    return peliculaCollection.find({}).toArray()
        .then(peliculas => res.status(200).json(peliculas))
        .catch(() => res.status(500).json({ mensaje: 'Error al consultar las películas' }));
}

export async function handleGetPeliculaByIdRequest(req, res) {
    let oid;
    try {
        oid = ObjectId.createFromHexString(req.params.id);
    } catch {
        return res.status(400).json({ mensaje: 'Id de película mal formado' });
    }
    return peliculaCollection.findOne({ _id: oid })
        .then(pelicula => {
            if (!pelicula) return res.status(404).json({ mensaje: 'Película no encontrada' });
            return res.status(200).json(pelicula);
        })
        .catch(() => res.status(500).json({ mensaje: 'Error al consultar la película' }));
}

export async function handleUpdatePeliculaByIdRequest(req, res) {
    let oid;
    try {
        oid = ObjectId.createFromHexString(req.params.id);
    } catch {
        return res.status(400).json({ mensaje: 'Id de película mal formado' });
    }
    let pelicula;
    try {
        pelicula = crearDocumento(Pelicula, req.body);
    } catch (error) {
        return res.status(400).json({ mensaje: error.message });
    }
    return peliculaCollection.updateOne({ _id: oid }, { $set: pelicula })
        .then(resultado => {
            // matchedCount permite reconocer una película aunque sus datos no cambien.
            if (resultado.matchedCount === 0) {
                return res.status(404).json({ mensaje: 'Película no encontrada' });
            }
            return res.status(200).json({ ...pelicula, _id: oid });
        })
        .catch(() => res.status(500).json({ mensaje: 'Error al actualizar la película' }));
}

export async function handleDeletePeliculaByIdRequest(req, res) {
    let oid;
    try {
        oid = ObjectId.createFromHexString(req.params.id);
    } catch {
        return res.status(400).json({ mensaje: 'Id de película mal formado' });
    }
    return peliculaCollection.deleteOne({ _id: oid })
        .then(resultado => {
            if (resultado.deletedCount === 0) {
                return res.status(404).json({ mensaje: 'Película no encontrada' });
            }
            return res.status(200).json({ mensaje: 'Película eliminada correctamente' });
        })
        .catch(() => res.status(500).json({ mensaje: 'Error al eliminar la película' }));
}
