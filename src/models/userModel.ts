import mongoose, { Schema } from "mongoose";
import type { IUser } from "./types.ts";


const UserSchema: Schema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  id: { type: Number, required: true, unique: true },
});


export const User = mongoose.model<IUser>("User", UserSchema);