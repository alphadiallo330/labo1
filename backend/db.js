const { MongoClient } = require("mongodb");
require('dotenv').config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.DB_NAME || "recommendations";

let client;
let db;

async function connectDB() {
  if (db) return db;
  
  try {
    console.log("🔌 Connexion à MongoDB Atlas...");
    client = new MongoClient(uri);
    await client.connect();
    db = client.db(dbName);
    console.log("✅ Connecté avec succès !");
    console.log(`📁 Base de données : ${dbName}`);
    return db;
  } catch (error) {
    console.error("❌ Erreur MongoDB :", error.message);
    throw error;
  }
}

module.exports = connectDB;