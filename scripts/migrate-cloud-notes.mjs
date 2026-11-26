import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is required");

try {
  await mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 10000 });
  const notes = mongoose.connection.collection("notes");
  const result = await notes.updateMany(
    { revision: { $exists: false } },
    { $set: { revision: 0 } },
  );
  await notes.createIndex({ createdBy: 1, updatedAt: -1, _id: -1 });
  const remaining = await notes.countDocuments({ revision: { $exists: false } });
  const indexes = await notes.listIndexes().toArray();
  const indexPresent = indexes.some(({ key }) => key.createdBy === 1 && key.updatedAt === -1 && key._id === -1);
  console.log(`Backfilled ${result.modifiedCount} notes; ${remaining} missing revision; list index ${indexPresent ? "present" : "missing"}.`);
  if (remaining || !indexPresent) process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
