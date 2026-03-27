import {User} from "../models/userModel.ts";
import type { IUser } from "../models/types.ts";
import { getNextSequence } from "../helpers/getNexSequence.helper.ts";

const users = [
  { id: 1, username: 'Alice', email: 'alice@example.com', password: 'hashedpassword1' },
  { id: 2, username: 'Bob', email: 'bob@example.com', password: 'hashedpassword2' },
  { id: 3, username: 'Charlie', email: 'charlie@example.com', password: 'hashedpassword3' }
];



export const getAllUsers = async() => {
  return users;
};

export const getUserById = async (id: number) => {

  
  const findedUser: IUser | null = await User.findOne({ id });

    if (!findedUser) {
        throw new Error("Usuario no encontrado");
    }

  return findedUser;
};

export const getUserByEmail = async (email: string) => {
  const user = await User.findOne({ email });
  return user;
};

export const createUser = async (name: string, email: string , password: string) => {
  //Validar que el email no exista ya en la base de datos
  const userExists = await User.findOne({ email });
  if (userExists) {
      throw new Error("Usuario ya existe");
  }

  const id = await getNextSequence("userId");

  const newUser = new User({
    username: name,
    email,
    password,
    id
  });

  await newUser.save();

  return { id: newUser.id, username: newUser.username};
};

export const updateUser = async (id: number, name: string, email: string) => {
  const user = await getUserById(id);
  if (user) {
    user.username = name;
    // user.email = emails
    return user;
  }
  return null;
};
