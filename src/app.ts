import express from 'express';
import paraderosRouter from './routers/paraderos.ts';
import  authRouter from "./routers/authRoutes.ts";
import userRouter from "./routers/userRoutes.ts";

const app = express();

app.use(express.json());

app.use('/auth', authRouter);

app.use('/', userRouter);

export default app;