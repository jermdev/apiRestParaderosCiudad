import paraderos from "./paraderos.json" with { type: "json" }; 
import type { newParadero, Paradero } from "../types.d.ts"

const paraderosData: Paradero[] = paraderos.vertices;

export const getParaderos = () => {
    return paraderosData;
};

export const getNumeroParaderos = () => {
    return paraderosData.length;
}

export const getParaderoById= (id: number): Paradero | undefined => {
    return paraderosData.find(paradero => paradero.id === id);
}

export const addParadero = (nuevoParadero: newParadero): Paradero => {

    if (nuevoParadero.id === undefined) {
        const newId = paraderosData.length > 0 ? Math.max(...paraderosData.map(p => p.id)) + 1 : 1;
        nuevoParadero.id = newId;
    }

    if (nuevoParadero.adyacentes === undefined) {
        nuevoParadero.adyacentes = [];
    }

    const newParadero: Paradero = { ...nuevoParadero , id: nuevoParadero.id! };

    paraderosData.push(newParadero);
    return newParadero;
}
