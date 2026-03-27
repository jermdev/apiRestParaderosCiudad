export type Adyacencia = {
    destino: number;
    distancia:  string | number;
}

export interface Paradero {
    id: number;
    nombre: string;
    x: number;
    y: number;
    adyacentes: Adyacencia[];
};

export interface jwtPayload {
    id: number;
    username: string;
    iat?: number;
    exp?: number;
}

export interface LoginRequestBody {
  email: string;
  password: string;
}

export type NewUser = {
    email: string;
    username: string;
    password: string;
}

export type User = {
    username: string;
    password: string;
}

export type AuthLoginResponse = {
    token: string;
    isValidPassword: boolean;
}

export type AuthRegisterResponse = {
    token: string;
}


export type newParadero = Omit<Paradero, 'id'> & { id?: number };