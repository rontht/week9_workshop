import { connectDB, getDB, closeDB } from "./db.js";

(async () => {
  try {
    await connectDB();
    const db = getDB();
    const products = [
      {
        id: 1,
        name: "Product 1",
        description: "Description for product 1",
        price: 9.99,
        units: 100,
      },
      {
        id: 2,
        name: "Product 2",
        description: "Description for product 2",
        price: 14.99,
        units: 40,
      },
      {
        id: 3,
        name: "Product 3",
        description: "Description for product 3",
        price: 24.99,
        units: 33,
      },
    ];
    await db.collection("products").insertMany(products);
  } catch (e) {
    console.error("create product failed:", e.message);
  } finally {
    await closeDB();
  }
})();
