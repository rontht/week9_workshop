import { connectDB, getDB, closeDB } from "./db.js";

(async () => {
  try {
    await connectDB();
    const db = getDB();

    const filter = { id: 3 };

    const result = await db.collection("products").deleteOne(filter);

    if (result.deletedCount === 0) {
      console.log("Error while trying to remove.");
    } else {
      console.log("Remove completed.");
    }
  } catch (err) {
    console.error("Delete failed:", err.message);
  } finally {
    await closeDB();
  }
})();
