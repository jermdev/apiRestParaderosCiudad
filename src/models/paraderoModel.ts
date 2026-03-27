import mongoose, { Schema } from "mongoose";
import type { IParadero } from "./types.ts";

const ParaderoSchema: Schema<IParadero> = new Schema({
  itemId: { type: Number, required: true },
  nombre: { type: String, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  adyacentes: [{ type: Schema.Types.ObjectId, ref: "Adyacencia" }]
});

export const Paradero = mongoose.model<IParadero>("Paradero", ParaderoSchema);