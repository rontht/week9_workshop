import { connectDB, getDB, closeDB } from "./db.js";

(async () => {
  try {
    await connectDB();
    const db = getDB();

    const filter = { id: 2 };
    const update = {
      $set: {
        price: 99.99,
        units: 50,
        description: "Newly updated product 2's description",
      },
    };

    const result = await db.collection("products").updateOne(filter, update);

    if (result.matchedCount === 0) {
      console.log("Error while trying to update.");
    } else {
      console.log("Update successful.");
    }
  } catch (e) {
    console.error("create product failed:", e.message);
  } finally {
    await closeDB();
  }
})();
