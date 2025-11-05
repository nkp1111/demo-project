import type { NextFunction, Request, Response } from "express";
import { verify, type JwtPayload } from "jsonwebtoken";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const bearerToken = req.headers["authorization"];
    let jwtToken = null;
    if (bearerToken?.startsWith("Bearer")) {
      const [_, token] = bearerToken.split(" ");
      jwtToken = token;
    }
    if (!jwtToken) {
      res.status(401).json({ message: "Unauthorized" });
    }

    const data: JwtPayload | string = (await verify(
      jwtToken!,
      process.env.SECRET_KEY!
    )) as JwtPayload;

    const { id } = data;

    req.body.userId = id;
    next();
  } catch (error) {
    throw error;
  }
};
