import type { newParadero, Adyacencia, NewUser, LoginRequestBody } from "./types.d.ts"

const parseNumber = (value: any, typeValue: string): number => {
    const parsed = Number(value);
    if (isNaN(parsed)) {
        throw new Error(`Valor para ${typeValue} no numérico: ${value}`);
    }
    return parsed;
}


const isString = (string: string): boolean => {
    return typeof string === 'string';
}

const parceNombre = (nombre: any): string => {
    if (!isString(nombre)) {
        throw new Error(`Error en nombre, valor ${nombre} no es un string`);
    }
    return nombre;
}

const isAdyacenciaArray = (array: any): boolean => {
    return Array.isArray(array) && array.every(item => 
        typeof item.destino === 'number' && 
        (typeof item.distancia === 'string' || typeof item.distancia === 'number')
    );
}

const parseAdyacentes = (adyacentes: any): Adyacencia[] => {
    if (!isAdyacenciaArray(adyacentes)) {
        throw new Error(`Adyacentes no es un array válido: ${JSON.stringify(adyacentes)}`);
    }
    return adyacentes.map((item: any) => ({
        destino: parseNumber(item.destino, 'destino'),
        distancia: typeof item.distancia === 'string' ? item.distancia : parseNumber(item.distancia, 'distancia')
    }));
}

export const crearNuevoParadero = (data: any): newParadero => {
    const { id, nombre, x, y, adyacentes } = data;
    
    if (id === undefined ||  adyacentes === undefined) {
        const nuevoParadero: newParadero = {
    
        nombre: parceNombre(nombre),
        x: parseNumber(x, 'x'),
        y: parseNumber(y, 'y'),
        adyacentes: [],
        };

        return nuevoParadero;

    }

    const nuevoParadero: newParadero = {
        id: parseNumber(id, 'id'),
        nombre: parceNombre(nombre),
        x: parseNumber(x, 'x'),
        y: parseNumber(y, 'y'),
        adyacentes: parseAdyacentes(adyacentes)
    };

    return nuevoParadero;
}


// Auth utils

const validateEmail = (email: any): string => {
    if (!isString(email) || !email.includes('@')) {
        throw new Error(`Email no válido: ${email}`);
    }
    return email;
}

const validatePassword = (password: any): string => {
    if (!isString(password) || password.length < 6) {
        throw new Error(`Password no válido, debe tener al menos 6 caracteres: ${password}`);
    }
    return password;
}

const validateUsername = (username: any): string => {
    if (!isString(username) || username.length < 3) {
        throw new Error(`Username no válido, debe tener al menos 3 caracteres: ${username}`);
    }
    return username;
}

export const CreateNewUser = (data: any): NewUser => {

    const { email, username, password } = data;

    return {
        email: validateEmail(email),
        username: validateUsername(username),
        password: validatePassword(password)
    }
}

export const loginHandler = (data: any): LoginRequestBody => {  

    const { email, password } = data;
    return {
        email: validateEmail(email),
        password: validatePassword(password)
    }
}