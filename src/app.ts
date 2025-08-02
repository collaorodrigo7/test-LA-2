import express, { Application, Request, Response, NextFunction } from "express";
import cors from "cors";

export const createApp = (): Application => {
  const app = express();

  // CORS middleware
  app.use(
    cors({
      origin: process.env.FRONTEND_URL || "http://localhost:4200",
      credentials: true,
    })
  );

  // Body parsing middleware
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true, limit: "10mb" }));

  // Root endpoint - redirect to API documentation
  app.get("/", (req: Request, res: Response) => {
    res.send("hello world");
  });

  return app;
};
