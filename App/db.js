import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();
const MONGO_URL = process.env.mongo_url || "mongodb://127.0.0.1";
const MONGO_PORT = process.env.mongo_port || 27017;
const MONGO_DB_NAME = process.env.mongo_name || "mydb";

const mongo_url = `${MONGO_URL}:${MONGO_PORT}`;
const client = new MongoClient(mongo_url);
let db;

async function connectDB() {
  await client.connect();
  db = client.db(MONGO_DB_NAME);
}

function getDB() {
  if (!db) throw new Error("DB not initialized. Call connectDB() first.");
  console.log("Database connection established");
  return db;
}

async function health() {
  const database = getDB();
  await database.command({ ping: 1 });
  console.log("Pinged your deployment. You successfully connected to MongoDB!");
}

async function closeDB() {
  await client.close();
  db = null;
  console.log("Database connection closed");
}

export { connectDB, getDB, health, closeDB };
