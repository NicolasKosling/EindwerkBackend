// Backend/src/middleware/auth.ts
import { Request, Response, NextFunction, RequestHandler } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import { ParsedQs } from "qs";
import jwt from "jsonwebtoken";

export const requireAuth: RequestHandler<
  ParamsDictionary,
  any,
  any,
  ParsedQs,
  Record<string, any>
> = async (
  req: Request<ParamsDictionary, any, any, ParsedQs, Record<string, any>>,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  const token =
    typeof authHeader === "string" ? authHeader.split(" ")[1] : undefined;
  if (!token) {
    return next({ status: 401, message: "Missing token" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);
    // @ts-ignore
    req.user = payload;
    next();
  } catch {
    return next({ status: 401, message: "Invalid token" });
  }
};
