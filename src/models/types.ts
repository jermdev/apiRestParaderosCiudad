import {Document} from "mongoose";

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  id: number;
}

export interface ICounter extends Document {
  name: string;
  value: number;
}