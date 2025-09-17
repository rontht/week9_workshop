import { connectDB, getDB, closeDB } from "./db.js";

(async () => {
  try {
    await connectDB();
    const db = getDB();
    const products = await db
      .collection("products")
      .find({})
      .sort({ id: 1 })
      .toArray();

    for (let i = 0; i < products.length; i++) {
      console.log(products[i]);
    }
  } catch (e) {
    console.error("create product failed:", e.message);
  } finally {
    await closeDB();
  }
})();
