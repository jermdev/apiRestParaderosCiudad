import mongoose, { Schema } from "mongoose";
import type { IAdyacencia } from "./types.ts";

const AdyacenciaSchema: Schema<IAdyacencia> = new Schema({
  idDestino: { type: Number, required: true },
  valor: { type: Number, required: true },
});

export const Adyacencia = mongoose.model<IAdyacencia>("Adyacencia", AdyacenciaSchema);