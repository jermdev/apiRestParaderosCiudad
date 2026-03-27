import {Document, Types} from "mongoose";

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

export interface IRedTransporte extends Document {
  nombre: string;
 _id: Types.ObjectId;
  user: Types.ObjectId | IUser["_id"]; // Referencia al usuario

  paraderos: IParadero[]; // Lista de paraderos asociados a esta red de transporte
}

export interface IParadero extends Document {
  itemId: number;
  nombre: string;
  x: number;
  y: number;

  adyacentes?: IParadero[]; // Lista de paraderos adyacentes
}

export interface IAdyacencia extends Document {
  idDestino: IParadero["itemId"]; // Referencia al paradero adyacente
  valor: number; // Valor de la adyacencia
}