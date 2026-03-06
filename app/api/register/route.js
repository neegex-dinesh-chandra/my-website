import db from "@/lib/db";
import bcrypt from "bcryptjs";


export async function POST(req) {
  try {
    const { name, email, password } = await req.json();

    // Hash the password on the server
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into MySQL
    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    return Response.json({ message: "User registered successfully" });
  } catch (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }
}