import mongoose, { Schema } from "mongoose";
import type { IUser } from "./types.ts";
import type { RedTransporte } from "./redTrasporteModel.ts";


const UserSchema: Schema = new Schema({
  id: { type: Number, required: true, unique: true },
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  RedTransporte: [{ type: Schema.Types.ObjectId, ref: "RedTransporte" }]
});


export const User = mongoose.model<IUser>("User", UserSchema);