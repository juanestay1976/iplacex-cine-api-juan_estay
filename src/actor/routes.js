import express from 'express';
import {
    handleInsertActorRequest, handleGetActoresRequest,
    handleGetActorByIdRequest, handleGetActoresByPeliculaIdRequest
} from './controller.js';

export const ActorRoutes = express.Router();
ActorRoutes.post('/actor', handleInsertActorRequest);
ActorRoutes.get('/actores', handleGetActoresRequest);
ActorRoutes.get('/actor/pelicula/:idPelicula', handleGetActoresByPeliculaIdRequest);
ActorRoutes.get('/actor/:id', handleGetActorByIdRequest);
