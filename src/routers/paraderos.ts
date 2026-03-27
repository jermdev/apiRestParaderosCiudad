import express  from "express";
import * as paraderoServicio from "../service/paraderos.service.ts"
import type { Paradero } from "../types.d.ts"
import { crearNuevoParadero } from "../utils.ts";

const router = express.Router();

router.get('/', (req: express.Request, res: express.Response) => {
    
    res.send(paraderoServicio.getParaderos());
});

router.post('/', (req: express.Request, res: express.Response) => {
   try {

    const createdParadero = crearNuevoParadero(req.body);

    const newParadero: Paradero = paraderoServicio.addParadero(createdParadero);

    res.json(newParadero);
   } catch (error) {
    res.status(400).json({ error: (error as Error).message });
   }
   
});

router.get('/:id', (req: express.Request, res: express.Response) => {
    const { id } = req.params;

    const idInt = Number(id);

    const paradero: Paradero | undefined = paraderoServicio.getParaderoById(idInt);

    if (paradero) {
        res.send(paradero);
    } else {
        res.status(404).send( `Paradero con id ${id} no encontrado`);
    }
});

export default router;