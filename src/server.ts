import 'dotenv/config';
import app from './app.ts';
import { connectDB } from "./config/database.ts";

connectDB();

const port = process.env.PORT || 3000;

// app.use('/paraderos', paraderosRouter);

app.listen(port, () => {
  console.log(`Servidor orriendo en http://localhost:${port}`);
});