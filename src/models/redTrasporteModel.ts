import mongoose, { Schema } from "mongoose";
import type { IRedTransporte } from "./types.ts";

const RedTransporteSchema = new Schema({
    nombre: { type: String, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true }, // Referencia al usuario
    paraderos: [{ type: Schema.Types.ObjectId, ref: "Paradero" }] // Lista de paraderos asociados a esta red de transporte
});

export const RedTransporte = mongoose.model<IRedTransporte>("RedTransporte", RedTransporteSchema);