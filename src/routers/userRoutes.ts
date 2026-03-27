import express  from "express";
import { authMiddleware } from "../middlewares/authToken.ts";
import {getUserById} from "../service/userService.ts";
const router = express.Router();

router.get('/user', authMiddleware, async (req: express.Request, res: express.Response) => {
    try {
        const user = await getUserById((req as any).user.id);
        res.json({ user, userId: (req as any).user.id });
    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

export default router;