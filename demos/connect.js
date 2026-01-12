import dotenv from "dotenv";
import { MongoClient } from "mongodb";

dotenv.config();

const client = new MongoClient(process.env.DB);

async function run() {
  try {
    await client.connect();
    console.log("connected to db");
  } catch (err) {
    console.error("Connection error:", err);
  } finally {
    await client.close();
  }
}

run();