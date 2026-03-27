import express  from "express";
import type { AuthLoginResponse, NewUser } from "../types.d.ts";
import { login, register } from "../service/authService.ts";
import { CreateNewUser, loginHandler } from "../utils.ts";

const router = express.Router();

router.post('/login', async (req: express.Request, res: express.Response) => {
    try {
        const loginData = loginHandler(req.body);
        
        const authResponse: AuthLoginResponse = await login(loginData);

        if (authResponse.isValidPassword) {
            res.json({ token: authResponse.token });
        } else {
            res.status(401).json({ message: 'Credenciales inválidas' });
        }

    } catch (error) {
        
        res.status(401).json({ message: 'Credenciales inválidas' });
    }

});

router.post('/register', async (req: express.Request, res: express.Response) => {
    try {
        const newUser = CreateNewUser(req.body);

        const authResponse = await register(newUser);

        res.json({ token: authResponse.token });
    } catch (error) {
        res.status(400).json({ message: 'Error al registrar el usuario', error });
    }
});

export default router;
