import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET = process.env.SECRET;


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
      return res.status(401).json({ error: "Token requerido" });
    }
    
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({ error: "Token requerido" });
    }

  try {
    const decoded = jwt.verify(token, SECRET as string);
    (req as any).user = decoded;
    next();
  } catch {
    return res.status(403).json({ error: "Token inválido" });
  }
}