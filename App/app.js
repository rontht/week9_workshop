import { connectDB, getDB, closeDB } from "./db.js";

(async () => {
  await connectDB();
  const db = getDB();
  const exists = await db.listCollections({ name: "products" }).hasNext();

  // drop if exist
  if (exists) {
    await db.collection("products").drop();
  }

  // enforce restriction
  await db.createCollection("products", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id", "name", "description", "price", "units"],
        properties: {
          id: {
            bsonType: "int",
            description: "Unique numerical identifier",
          },
          name: {
            bsonType: "string",
            maxLength: 50,
            description: "String up to 50 characters long",
          },
          description: {
            bsonType: "string",
            maxLength: 255,
            description: "String up to 255 characters long",
          },
          price: {
            bsonType: ["double", "decimal"],
            description: "Floating point number to 2 decimal places",
          },
          units: {
            bsonType: "int",
            description: "Integer value of number of items in stock",
          },
        },
      },
    },
  });

  await db.collection("products").createIndex({ id: 1 }, { unique: true });
  console.log("Products collection created!");
  await closeDB();
})();
