import type { AuthRegisterResponse, AuthLoginResponse, jwtPayload, NewUser, LoginRequestBody } from "../types.d.ts";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { getUserByEmail } from "../service/userService.ts";

import { createUser, getUserById } from "../service/userService.ts";
import { get } from "node:http";

const SECRET = process.env.SECRET;

export const login = async (loginData: LoginRequestBody): Promise<AuthLoginResponse> => {


    // busqueda en base de datos por email
    const user = await getUserByEmail(loginData.email);

    if (!user) {
        throw new Error("Usuario no encontrado");
    }

    
    const validPassword = await bcrypt.compare(loginData.password, user.password);

    if (SECRET === undefined) {
        throw new Error("SECRET no definido en las variables de entorno");
    }   

    const payload: jwtPayload = {
        id: user.id,
        username: user.username
    };

  const token = jwt.sign(
    payload,
    SECRET,
    { expiresIn: "1h" }
  );

  return { token, isValidPassword: validPassword };

};

export const register = async (newUser: NewUser): Promise<AuthRegisterResponse> => {

    const { email, username, password } = newUser;

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await createUser(username, email, hashedPassword);

    if (SECRET === undefined) {
        throw new Error("SECRET no definido en las variables de entorno");
    }

    
    const payload: jwtPayload = {
        id: createdUser.id,
        username: createdUser.username
    };
    
    console.log(createdUser.id, createdUser.username);
    

    const token = jwt.sign(
        payload,
        SECRET!,
        { expiresIn: "1h" }
    );
    return { token };
}