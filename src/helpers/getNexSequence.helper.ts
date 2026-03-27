import { Counter } from "../models/counterModel.ts";

export const getNextSequence = async (name: string): Promise<number> => {
  const counter = await Counter.findOneAndUpdate(
    { name },
    { $inc: { value: 1 } },
    { new: true, upsert: true }
  );

  if (!counter) {
    throw new Error("Error al obtener la colección de contadores");
  }

  if (!counter.value) {
    throw new Error("Error al obtener la colección del usuario: " + name);
  }


  return counter.value;
};