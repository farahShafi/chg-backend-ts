import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  if (err.code === "23505") {
    return res.status(409).json({ message: "Duplicate provider" });
  }

  res.status(500).json({ message: "Internal Server Error" });
};