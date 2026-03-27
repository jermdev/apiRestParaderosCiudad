import mongoose, { Schema } from "mongoose";


const counterSchema = new Schema({
  name: String,
  value: Number,
});

export const Counter = mongoose.model("Counter", counterSchema);