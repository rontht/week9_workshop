import http from "http";
import express from "express";
import cors from "cors";
import { Server } from "socket.io";
import dotenv from "dotenv";
import { connectDB, getDB, health } from "./db";
import {
  getProductList,
  updateProduct,
  addProduct,
  deleteProduct,
} from "./routes/productRoutes.js";
import { onMessage } from "./sockets.js";

dotenv.config();
const app = express();
const ALLOWED_ORIGINS = process.env.allowed_origins.split(" ");
const HTTP_PORT = process.env.http_port || 3000;

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin))
        return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ["GET", "POST", "DELETE", "PUT"],
  })
);

app.use(express.json());

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin))
        return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ["GET", "POST", "DELETE"],
  },
});

async function sockets() {
  io.on("connect", (socket) => {
    onMessage(io, socket);
  });
}
sockets();

async function mongo() {
  try {
    await connectDB();
    health();
    app.get("/", (_req, res) => res.send({ ok: true }));

    getProductList(app);
    updateProduct(app);
    addProduct(app);
    deleteProduct(app);
  } finally {
  }
}
mongo().catch(console.dir);

httpServer.listen(3000, () => {});

export { app, httpServer };
