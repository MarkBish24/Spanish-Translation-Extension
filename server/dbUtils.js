import { client, connectDB } from "./db.js";

await connectDB();

export async function getTranslation(spanish) {
  const result = await client.query(
    "SELECT english FROM translations WHERE spanish = $1",
    [spanish]
  );
  return result.rows[0]?.english || null;
}

export async function saveTranslation(spanish, english) {
  await client.query(
    "INSERT INTO translations (spanish, english) VALUES ($1, $2) ON CONFLICT (spanish) DO NOTHING",
    [spanish, english]
  );
}
